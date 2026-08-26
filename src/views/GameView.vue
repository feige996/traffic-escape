<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  History,
  Lightbulb,
  RotateCcw,
  Undo2,
  Redo2,
} from '@lucide/vue'
import { columnLabel, getLegalDistances, type Move, type Piece } from '../core'
import { levels } from '../data/levels'
import BoardGame from '../components/BoardGame.vue'
import IconButton from '../components/IconButton.vue'
import StepPlayer from '../components/StepPlayer.vue'
import { useGameStore } from '../stores/game'

const props = defineProps<{ id: string }>()
const router = useRouter()
const game = useGameStore()
const selectedPieceId = ref<string>()
const playerMode = ref<'replay' | 'solution' | null>(null)

const puzzle = computed(() => game.activePuzzle)
const levelIndex = computed(() => levels.findIndex((level) => level.id === puzzle.value?.id))
const selectedPiece = computed<Piece | undefined>(() =>
  game.boardState.pieces.find((piece) => piece.id === selectedPieceId.value),
)
const selectedDistances = computed(() => {
  if (!puzzle.value || !selectedPiece.value) return []
  return getLegalDistances(puzzle.value, game.boardState.pieces, selectedPiece.value.id)
})
const negativeDistance = computed(() => {
  const distances = selectedDistances.value.filter((distance) => distance < 0)
  return distances.length > 0 ? Math.max(...distances) : 0
})
const positiveDistance = computed(() => {
  const distances = selectedDistances.value.filter((distance) => distance > 0)
  return distances.length > 0 ? Math.min(...distances) : 0
})
const isHorizontal = computed(() => selectedPiece.value?.axis === 'horizontal')
const playerMoves = computed(() => playerMode.value === 'solution'
  ? puzzle.value?.solution ?? []
  : game.activeMoves)
const playerTitle = computed(() => playerMode.value === 'solution' ? '标准解答' : '本局回放')
const exitLabel = computed(() => puzzle.value ? `${columnLabel(puzzle.value.size - 1)}${puzzle.value.exitRow + 1}` : '')
const canShowReplay = computed(() => game.activeMoves.length > 0 || Boolean(game.getProgress(puzzle.value?.id ?? '')?.latest))

onMounted(async () => {
  await game.hydrate()
  openPuzzle(props.id)
})

watch(() => props.id, (id) => openPuzzle(id))

function openPuzzle(id: string): void {
  const exists = levels.some((level) => level.id === id)
  game.startPuzzle(exists ? id : levels[0]?.id ?? '')
  selectedPieceId.value = undefined
  playerMode.value = null
}

function handleMove(move: Move): void {
  if (game.tryMove(move)) selectedPieceId.value = move.pieceId
}

function nudge(distance: number): void {
  if (selectedPiece.value) handleMove({ pieceId: selectedPiece.value.id, distance })
}

function showReplay(): void {
  if (!canShowReplay.value) return
  playerMode.value = 'replay'
}

function showSolution(): void {
  playerMode.value = 'solution'
}

function goToOffset(offset: number): void {
  const next = levels[levelIndex.value + offset]
  if (next) void router.push({ name: 'play', params: { id: next.id } })
}
</script>

<template>
  <main v-if="puzzle" class="game-page">
    <header class="game-header">
      <RouterLink class="back-link" to="/"><ArrowLeft :size="19" aria-hidden="true" /> <span>关卡</span></RouterLink>
      <div class="game-title"><span>TRAFFIC ESCAPE</span><strong>停车场突围</strong></div>
      <div class="level-counter">{{ String(levelIndex + 1).padStart(2, '0') }} / {{ String(levels.length).padStart(2, '0') }}</div>
    </header>

    <section class="game-layout">
      <div class="play-area">
        <div class="game-context">
          <div>
            <p class="eyebrow">{{ puzzle.difficulty }}</p>
            <h1>{{ puzzle.name }}</h1>
          </div>
          <div class="stats" aria-label="当前游戏信息">
            <span><b>{{ game.moveCount }}</b> 步</span>
            <span>出口 {{ exitLabel }}</span>
          </div>
        </div>

        <div class="board-wrap">
          <BoardGame
            :puzzle="puzzle"
            :pieces="game.boardState.pieces"
            :selected-piece-id="selectedPieceId"
            :disabled="game.isSolved"
            @select="selectedPieceId = $event"
            @move="handleMove"
          />

          <div v-if="game.isSolved" class="success-overlay" role="status">
            <span class="success-mark"><Check :size="31" :stroke-width="3" aria-hidden="true" /></span>
            <strong>成功突围</strong>
            <span>{{ game.moveCount }} 步完成本关</span>
            <div class="success-actions">
              <IconButton :icon="History" label="回放本局" @click="showReplay" />
              <IconButton :icon="ChevronRight" label="下一关" tone="accent" :disabled="levelIndex === levels.length - 1" @click="goToOffset(1)" />
            </div>
          </div>
        </div>
      </div>

      <aside class="control-panel" aria-label="游戏控制">
        <section class="panel-block panel-block--selected">
          <p class="panel-label">已选车辆</p>
          <template v-if="selectedPiece">
            <div class="selected-summary">
              <span class="color-dot" :style="{ background: selectedPiece.color }"></span>
              <strong>{{ selectedPiece.isTarget ? '白色目标车' : selectedPiece.id }}</strong>
              <span>{{ selectedPiece.length }} 格{{ selectedPiece.axis === 'horizontal' ? '横向' : '纵向' }}</span>
            </div>
            <div class="nudge-controls">
              <IconButton
                :icon="isHorizontal ? ArrowLeft : ArrowUp"
                :label="isHorizontal ? '向左一格' : '向上一格'"
                :disabled="!negativeDistance || game.isSolved"
                @click="nudge(negativeDistance)"
              />
              <IconButton
                :icon="isHorizontal ? ArrowRight : ArrowDown"
                :label="isHorizontal ? '向右一格' : '向下一格'"
                :disabled="!positiveDistance || game.isSolved"
                @click="nudge(positiveDistance)"
              />
            </div>
          </template>
          <p v-else class="selection-empty">未选择车辆</p>
        </section>

        <section class="panel-block">
          <p class="panel-label">本局操作</p>
          <div class="command-grid">
            <IconButton :icon="Undo2" label="撤销" :disabled="!game.canUndo" @click="game.undo" />
            <IconButton :icon="Redo2" label="重做" :disabled="!game.canRedo" @click="game.redo" />
            <IconButton :icon="RotateCcw" label="重开" @click="game.restart" />
            <IconButton :icon="History" label="回放" :disabled="!canShowReplay" @click="showReplay" />
          </div>
        </section>

        <section class="panel-block solution-block">
          <div>
            <p class="panel-label">解答</p>
          </div>
          <IconButton :icon="Lightbulb" label="查看解答" tone="accent" @click="showSolution" />
        </section>

        <nav class="level-nav" aria-label="关卡切换">
          <IconButton :icon="ChevronLeft" label="上一关" :disabled="levelIndex <= 0" @click="goToOffset(-1)" />
          <span>{{ levelIndex + 1 }} / {{ levels.length }}</span>
          <IconButton :icon="ChevronRight" label="下一关" :disabled="levelIndex >= levels.length - 1" @click="goToOffset(1)" />
        </nav>
      </aside>
    </section>

    <StepPlayer
      :open="playerMode !== null"
      :puzzle="puzzle"
      :moves="playerMoves"
      :title="playerTitle"
      @close="playerMode = null"
    />
  </main>
</template>

<style scoped>
.game-page { min-height: 100svh; background: #eef5f3; color: #214851; }
.game-header { height: 64px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; width: min(1240px, calc(100% - 48px)); margin: 0 auto; border-bottom: 1px solid #d1e1dd; }
.back-link { display: inline-flex; width: fit-content; align-items: center; gap: 6px; color: #37656c; font-size: 14px; font-weight: 800; text-decoration: none; }.back-link:hover { color: #e05849; }
.game-title { display: flex; align-items: baseline; gap: 9px; color: #1c4651; }.game-title span { color: #419096; font-size: 11px; font-weight: 850; }.game-title strong { font-size: 16px; }
.level-counter { justify-self: end; color: #527571; font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; }
.game-layout { width: min(1240px, calc(100% - 48px)); margin: 0 auto; padding: 34px 0 48px; display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: clamp(26px, 5vw, 76px); align-items: start; }
.play-area { min-width: 0; }.game-context { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin: 0 56px 14px 28px; }.eyebrow, .panel-label { margin: 0; color: #39878c; font-size: 12px; font-weight: 850; letter-spacing: 0; }.game-context h1 { margin: 4px 0 0; color: #173e49; font-size: 28px; letter-spacing: 0; }
.stats { display: flex; gap: 14px; color: #668580; font-size: 13px; white-space: nowrap; }.stats b { color: #e15849; font-size: 18px; font-variant-numeric: tabular-nums; }
.board-wrap { position: relative; display: grid; place-items: center; min-height: 0; padding-right: 40px; }.success-overlay { position: absolute; z-index: 7; inset: 0 40px 0 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; background: rgb(10 56 58 / 73%); color: #fff; text-align: center; border-radius: 7px; }.success-mark { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: #f3c74b; color: #204f58; }.success-overlay strong { font-size: 24px; }.success-overlay > span:not(.success-mark) { color: #d7f0e8; font-size: 14px; }.success-actions { display: flex; gap: 8px; margin-top: 8px; }.success-actions :deep(.icon-button) { border-color: #fff; }.success-actions :deep(.is-accent) { border-color: #f3c74b; background: #f3c74b; color: #204f58; }

.control-panel { border-top: 3px solid #e15b49; background: #f8fcfb; box-shadow: 0 9px 22px rgb(24 70 72 / 10%); }.panel-block { padding: 19px; border-bottom: 1px solid #d9e7e3; }.panel-block--selected { min-height: 145px; }.selected-summary { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; margin-top: 12px; color: #234b55; font-size: 13px; }.selected-summary strong { font-size: 15px; }.selected-summary > span:last-child { color: #6e8783; font-size: 12px; }.color-dot { display: block; width: 12px; height: 12px; border-radius: 50%; border: 1px solid rgb(21 63 69 / 25%); }.nudge-controls { display: flex; gap: 8px; margin-top: 15px; }.nudge-controls :deep(.icon-button) { flex: 1; }.selection-empty { margin: 12px 0 0; color: #718a86; font-size: 13px; line-height: 1.65; }
.command-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }.command-grid :deep(.icon-button) { justify-content: flex-start; }
.solution-block { display: flex; align-items: end; justify-content: space-between; gap: 12px; }.solution-block :deep(.icon-button) { flex: none; white-space: nowrap; }
.level-nav { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; padding: 16px 19px; color: #63817d; font-size: 13px; font-variant-numeric: tabular-nums; text-align: center; }.level-nav :deep(.icon-button) { min-width: 42px; padding: 0; }.level-nav :deep(.icon-button:last-child) { justify-self: end; }

@media (max-width: 900px) { .game-layout { grid-template-columns: 1fr; gap: 24px; }.control-panel { display: grid; grid-template-columns: 1.2fr 1fr 1fr; border-left: 3px solid #e15b49; border-top: 0; }.panel-block { border-bottom: 0; border-right: 1px solid #d9e7e3; }.level-nav { grid-column: 1 / -1; border-top: 1px solid #d9e7e3; padding: 12px 19px; }.board-wrap { max-width: 700px; margin: 0 auto; }.game-context { max-width: 700px; margin-left: auto; margin-right: auto; } }
@media (max-width: 620px) { .game-header, .game-layout { width: min(100% - 28px, 1240px); }.game-header { height: 56px; }.game-title span, .back-link span { display: none; }.game-title strong { font-size: 15px; }.game-layout { padding: 24px 0 32px; }.game-context { margin: 0 46px 12px 20px; align-items: start; flex-direction: column; gap: 8px; }.game-context h1 { font-size: 23px; }.stats { font-size: 12px; }.board-wrap { padding-right: 42px; }.success-overlay { inset-right: 42px; }.success-overlay strong { font-size: 21px; }.success-actions :deep(.icon-button__label) { display: inline; }.control-panel { position: sticky; bottom: 0; z-index: 8; grid-template-columns: 1fr 1fr; box-shadow: 0 -5px 16px rgb(24 70 72 / 14%); }.panel-block { padding: 13px; }.panel-block--selected { display: none; }.solution-block { border-right: 0; }.solution-block :deep(.icon-button__label) { display: inline; }.command-grid { grid-template-columns: repeat(4, 1fr); margin-top: 0; }.command-grid :deep(.icon-button) { padding: 0; }.command-grid :deep(.icon-button__label) { display: none; }.panel-block:nth-child(2) { grid-column: 1 / -1; border-right: 0; border-bottom: 1px solid #d9e7e3; }.level-nav { display: none; } }
</style>
