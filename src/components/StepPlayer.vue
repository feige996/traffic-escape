<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from '@lucide/vue'
import { replayMoves, type Move, type Puzzle } from '../core'
import BoardGame from './BoardGame.vue'
import IconButton from './IconButton.vue'

const props = defineProps<{
  open: boolean
  puzzle: Puzzle
  moves: Move[]
  title: string
}>()

const emit = defineEmits<{ close: [] }>()

const cursor = ref(0)
const playing = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const state = computed(() => replayMoves(props.puzzle, props.moves.slice(0, cursor.value)))
const currentMove = computed(() => props.moves[cursor.value - 1])
const canGoBack = computed(() => cursor.value > 0)
const canGoForward = computed(() => cursor.value < props.moves.length)
const moveText = computed(() => {
  const move = currentMove.value
  if (!move) return '初始局面'
  const piece = props.puzzle.pieces.find((candidate) => candidate.id === move.pieceId)
  const direction = piece?.axis === 'vertical'
    ? (move.distance > 0 ? '向下' : '向上')
    : (move.distance > 0 ? '向右' : '向左')
  const distance = Math.abs(move.distance)
  return cursor.value === props.moves.length && state.value.escaped
    ? `第 ${cursor.value} 步：目标车辆驶出出口`
    : `第 ${cursor.value} 步：${move.pieceId} ${direction} ${distance} 格`
})

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) cursor.value = 0
    stop()
  },
)

function previous(): void {
  stop()
  cursor.value = Math.max(0, cursor.value - 1)
}

function next(): void {
  cursor.value = Math.min(props.moves.length, cursor.value + 1)
  if (!canGoForward.value) stop()
}

function restart(): void {
  stop()
  cursor.value = 0
}

function togglePlay(): void {
  if (playing.value) {
    stop()
    return
  }
  if (!canGoForward.value) cursor.value = 0
  playing.value = true
  timer = setInterval(() => {
    if (cursor.value >= props.moves.length) {
      stop()
      return
    }
    next()
  }, 700)
}

function stop(): void {
  playing.value = false
  if (timer) {
    clearInterval(timer)
    timer = undefined
  }
}

function close(): void {
  stop()
  emit('close')
}

onBeforeUnmount(stop)
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="player-overlay" role="presentation" @click.self="close">
      <section class="player-dialog" role="dialog" aria-modal="true" :aria-label="title">
        <header class="player-header">
          <div>
            <h2>{{ title }}</h2>
          </div>
          <IconButton :icon="X" label="关闭" @click="close" />
        </header>

        <div class="player-board">
          <BoardGame
            :puzzle="puzzle"
            :pieces="state.pieces"
            :highlighted-piece-id="currentMove?.pieceId"
            disabled
          />
        </div>

        <div class="player-status" aria-live="polite">
          <strong>{{ moveText }}</strong>
          <span>{{ cursor }} / {{ moves.length }}</span>
        </div>
        <div class="player-progress" aria-hidden="true"><span :style="{ width: `${moves.length ? cursor / moves.length * 100 : 0}%` }"></span></div>

        <footer class="player-controls">
          <IconButton :icon="RotateCcw" label="从头播放" @click="restart" />
          <IconButton :icon="ChevronLeft" label="上一步" :disabled="!canGoBack" @click="previous" />
          <IconButton :icon="playing ? Pause : Play" :label="playing ? '暂停' : '播放'" tone="accent" @click="togglePlay" />
          <IconButton :icon="ChevronRight" label="下一步" icon-placement="end" :disabled="!canGoForward" @click="next" />
        </footer>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.player-overlay { position: fixed; z-index: 20; inset: 0; box-sizing: border-box; overflow-y: auto; display: grid; place-items: center; padding: 24px; background: rgb(8 35 42 / 55%); }
.player-dialog { width: min(640px, 100%); max-height: calc(100dvh - 48px); overflow-y: auto; border-radius: 8px; background: #f7fbfa; box-shadow: 0 24px 70px rgb(4 22 27 / 34%); }
.player-header { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 20px 22px 16px; border-bottom: 1px solid #d5e3df; }
.player-header h2 { margin: 0; color: #173d48; font-size: 20px; }
.player-board { box-sizing: border-box; width: min(100%, 510px); margin: 0 auto; padding: 18px 58px 8px 24px; display: grid; place-items: center; }
.player-status { display: flex; justify-content: space-between; gap: 14px; padding: 4px 24px 10px; color: #315c61; font-size: 14px; }
.player-status span { color: #66837f; font-variant-numeric: tabular-nums; }
.player-progress { height: 5px; margin: 0 24px; overflow: hidden; border-radius: 999px; background: #d9e8e4; }
.player-progress span { display: block; height: 100%; border-radius: inherit; background: #20a0a1; transition: width .18s ease; }
.player-controls { display: flex; justify-content: center; gap: 8px; padding: 18px 24px 22px; }

@media (max-width: 560px) {
  .player-overlay { align-items: center; min-height: 100dvh; padding: 12px; }
  .player-dialog { max-height: calc(100dvh - 24px); overflow-y: auto; }
  .player-header { padding: 16px; }
  .player-board { width: 100%; padding: 18px 42px 8px 12px; }
  .player-controls { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); justify-content: stretch; padding: 16px; }
  .player-controls :deep(.icon-button) { width: 100%; min-width: 0; padding: 0 8px; white-space: nowrap; }
  .player-controls :deep(.icon-button:nth-child(1)) { order: 1; }
  .player-controls :deep(.icon-button:nth-child(3)) { order: 2; }
  .player-controls :deep(.icon-button:nth-child(2)) { order: 3; }
  .player-controls :deep(.icon-button:nth-child(4)) { order: 4; }
  .player-status { padding: 4px 16px 10px; }
  .player-progress { margin: 0 16px; }
}
</style>
