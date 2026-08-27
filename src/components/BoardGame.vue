<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { columnLabel, getLegalDistances, type Move, type Piece, type Puzzle } from '../core'
import VehiclePiece from './VehiclePiece.vue'

const props = defineProps<{
  puzzle: Puzzle
  pieces: Piece[]
  selectedPieceId?: string
  highlightedPieceId?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  move: [move: Move]
  select: [pieceId: string]
}>()

const boardElement = ref<HTMLElement | null>(null)
const drag = ref<{
  pieceId: string
  axis: Piece['axis']
  startX: number
  startY: number
  offset: number
  min: number
  max: number
} | null>(null)

const columnLabels = computed(() => Array.from({ length: props.puzzle.size }, (_, index) => columnLabel(index)))
const rowLabels = computed(() => Array.from({ length: props.puzzle.size }, (_, index) => index + 1))
const visiblePieces = computed(() => props.pieces.filter((piece) => piece.x < props.puzzle.size && piece.y < props.puzzle.size))

function onPiecePointerDown(piece: Piece, event: PointerEvent): void {
  emit('select', piece.id)
  if (props.disabled || event.button !== 0) return

  const legalDistances = getLegalDistances(props.puzzle, props.pieces, piece.id)
  if (legalDistances.length === 0) return

  const target = event.currentTarget as HTMLElement
  target.setPointerCapture?.(event.pointerId)
  drag.value = {
    pieceId: piece.id,
    axis: piece.axis,
    startX: event.clientX,
    startY: event.clientY,
    offset: 0,
    min: Math.min(...legalDistances),
    max: Math.max(...legalDistances),
  }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp, { once: true })
  window.addEventListener('pointercancel', cancelDrag, { once: true })
}

function onPointerMove(event: PointerEvent): void {
  const activeDrag = drag.value
  const board = boardElement.value
  if (!activeDrag || !board) return

  const rect = board.getBoundingClientRect()
  const cellSize = rect.width / props.puzzle.size
  const delta = activeDrag.axis === 'horizontal'
    ? event.clientX - activeDrag.startX
    : event.clientY - activeDrag.startY
  activeDrag.offset = Math.min(Math.max(delta, activeDrag.min * cellSize), activeDrag.max * cellSize)
}

function onPointerUp(): void {
  const activeDrag = drag.value
  const board = boardElement.value
  if (!activeDrag || !board) {
    cancelDrag()
    return
  }

  const cellSize = board.getBoundingClientRect().width / props.puzzle.size
  const desired = Math.round(activeDrag.offset / cellSize)
  const legalDistances = getLegalDistances(props.puzzle, props.pieces, activeDrag.pieceId)
  const distance = closestLegalDistance(desired, legalDistances)
  if (distance !== 0) emit('move', { pieceId: activeDrag.pieceId, distance })
  cancelDrag()
}

function closestLegalDistance(desired: number, legalDistances: number[]): number {
  if (desired === 0 || legalDistances.length === 0) return 0
  return legalDistances.reduce((closest, candidate) =>
    Math.abs(candidate - desired) < Math.abs(closest - desired) ? candidate : closest,
  )
}

function cancelDrag(): void {
  drag.value = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', cancelDrag)
}

onBeforeUnmount(cancelDrag)
</script>

<template>
  <div class="board-shell" :style="{ '--board-size': puzzle.size }">
    <div class="board-corner" aria-hidden="true"></div>
    <div class="column-labels" aria-hidden="true">
      <span v-for="label in columnLabels" :key="label">{{ label }}</span>
    </div>
    <div class="row-labels" aria-hidden="true">
      <span v-for="label in rowLabels" :key="label">{{ label }}</span>
    </div>
    <div ref="boardElement" class="board" :class="{ 'is-locked': disabled }">
      <div class="exit" :style="{ top: `calc(${puzzle.exitRow * 100}% / ${puzzle.size})` }" aria-label="右侧出口">
        <span>出口</span>
      </div>
      <VehiclePiece
        v-for="piece in visiblePieces"
        :key="piece.id"
        :piece="piece"
        :board-size="puzzle.size"
        :selected="piece.id === selectedPieceId"
        :highlighted="piece.id === highlightedPieceId"
        :dragging="drag?.pieceId === piece.id"
        :offset="drag?.pieceId === piece.id ? drag.offset : 0"
        :disabled="disabled"
        @pointerdown="onPiecePointerDown(piece, $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.board-shell {
  --label-size: 28px;
  display: grid;
  grid-template-columns: var(--label-size) 1fr;
  grid-template-rows: var(--label-size) 1fr;
  width: min(100%, 620px);
  user-select: none;
}
.board-corner { grid-area: 1 / 1; }
.column-labels { grid-area: 1 / 2; display: grid; grid-template-columns: repeat(var(--board-size), 1fr); align-items: end; padding-bottom: 5px; }
.row-labels { grid-area: 2 / 1; display: grid; grid-template-rows: repeat(var(--board-size), 1fr); align-items: center; padding-right: 7px; }
.column-labels span, .row-labels span { color: #5d7b78; font-size: 13px; font-weight: 800; text-align: center; }

.board {
  grid-area: 2 / 2;
  position: relative;
  aspect-ratio: 1;
  overflow: visible;
  border: 9px solid #8e613d;
  border-radius: 7px;
  background-color: #cd955e;
  background-image: url('../assets/road-texture.svg'), linear-gradient(to right, transparent calc(100% - 2px), rgb(107 65 37 / 52%) calc(100% - 2px)), linear-gradient(to bottom, transparent calc(100% - 2px), rgb(107 65 37 / 52%) calc(100% - 2px));
  background-size: 96px 96px, calc(100% / var(--board-size)) 100%, 100% calc(100% / var(--board-size));
  box-shadow: inset 0 0 0 3px rgb(255 221 161 / 30%), 0 9px 20px rgb(29 62 65 / 18%);
  touch-action: none;
}
.board.is-locked { filter: saturate(.82); }

.exit {
  position: absolute;
  z-index: 1;
  left: calc(100% + 9px);
  width: 56px;
  height: calc(100% / var(--board-size));
  display: flex;
  align-items: center;
  color: #28636a;
  font-size: 12px;
  font-weight: 800;
}
.exit::before { content: ''; width: 23px; height: 40%; background: #e8614e; clip-path: polygon(0 28%, 66% 28%, 66% 0, 100% 50%, 66% 100%, 66% 72%, 0 72%); }
.exit span { margin-left: 4px; writing-mode: vertical-rl; letter-spacing: 1px; }

@media (max-width: 560px) {
  .board-shell { --label-size: 22px; }
  .column-labels span, .row-labels span { font-size: 11px; }
  .board { border-width: 7px; }
  .exit { left: calc(100% + 7px); width: 36px; font-size: 10px; }
  .exit::before { width: 16px; }
}
</style>
