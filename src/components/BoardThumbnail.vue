<script setup lang="ts">
import { computed } from 'vue'
import type { Piece, Puzzle } from '../core'
import VehiclePiece from './VehiclePiece.vue'

const props = defineProps<{
  puzzle: Puzzle
}>()

const pieces = computed<Piece[]>(() => props.puzzle.pieces.filter((piece) => piece.x < props.puzzle.size && piece.y < props.puzzle.size))
</script>

<template>
  <div class="board-thumbnail" :style="{ '--board-size': puzzle.size }" aria-hidden="true">
    <div class="thumbnail-exit" :style="{ top: `calc(${puzzle.exitRow * 100}% / ${puzzle.size})` }"></div>
    <VehiclePiece
      v-for="piece in pieces"
      :key="piece.id"
      :piece="piece"
      :board-size="puzzle.size"
      static-display
      disabled
    />
  </div>
</template>

<style scoped>
.board-thumbnail {
  position: relative;
  aspect-ratio: 1;
  overflow: visible;
  border: 5px solid #8e613d;
  border-radius: 5px;
  background-color: #cd955e;
  background-image: url('../assets/road-texture.svg'), linear-gradient(to right, transparent calc(100% - 1px), rgb(107 65 37 / 55%) calc(100% - 1px)), linear-gradient(to bottom, transparent calc(100% - 1px), rgb(107 65 37 / 55%) calc(100% - 1px));
  background-size: 64px 64px, calc(100% / var(--board-size)) 100%, 100% calc(100% / var(--board-size));
  box-shadow: inset 0 0 0 2px rgb(255 221 161 / 26%);
  pointer-events: none;
}

.thumbnail-exit {
  position: absolute;
  z-index: 1;
  left: calc(100% + 5px);
  width: 9px;
  height: calc(100% / var(--board-size));
  background: #e8614e;
  clip-path: polygon(0 28%, 55% 28%, 55% 0, 100% 50%, 55% 100%, 55% 72%, 0 72%);
}

:deep(.vehicle) { z-index: 2; }
:deep(.vehicle__body) { border-width: 1px; }
:deep(.vehicle__wheel) { border-width: 1px; }

@media (max-width: 620px) {
  .board-thumbnail { border-width: 4px; }
  .thumbnail-exit { left: calc(100% + 4px); width: 7px; }
}
</style>
