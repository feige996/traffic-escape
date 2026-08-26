<script setup lang="ts">
import { computed } from 'vue'

export type DisplayPiece = {
  id: string
  x: number
  y: number
  length: number
  axis: 'horizontal' | 'vertical'
  color: string
  isTarget?: boolean
}

const props = defineProps<{
  piece: DisplayPiece
  boardSize: number
  selected?: boolean
  highlighted?: boolean
  dragging?: boolean
  offset?: number
  disabled?: boolean
}>()

const emit = defineEmits<{ pointerdown: [event: PointerEvent] }>()

const pieceStyle = computed(() => {
  const offset = props.offset ?? 0
  const offsetX = props.piece.axis === 'horizontal' ? offset : 0
  const offsetY = props.piece.axis === 'vertical' ? offset : 0
  const left = `calc(${props.piece.x * 100}% / ${props.boardSize} + ${offsetX}px + 4px)`
  const top = `calc(${props.piece.y * 100}% / ${props.boardSize} + ${offsetY}px + 4px)`
  const width = props.piece.axis === 'horizontal'
    ? `calc(${props.piece.length * 100}% / ${props.boardSize} - 8px)`
    : `calc(100% / ${props.boardSize} - 8px)`
  const height = props.piece.axis === 'vertical'
    ? `calc(${props.piece.length * 100}% / ${props.boardSize} - 8px)`
    : `calc(100% / ${props.boardSize} - 8px)`

  return { left, top, width, height, '--vehicle-color': props.piece.color }
})
</script>

<template>
  <button
    class="vehicle"
    :class="[
      `is-${piece.axis}`,
      { 'is-target': piece.isTarget, 'is-selected': selected, 'is-highlighted': highlighted, 'is-dragging': dragging },
    ]"
    :style="pieceStyle"
    type="button"
    :aria-label="`${piece.id}${piece.isTarget ? '，目标车辆' : ''}`"
    :disabled="disabled"
    @pointerdown="emit('pointerdown', $event)"
  >
    <span class="vehicle__body" aria-hidden="true">
      <span class="vehicle__stripe"></span>
      <span class="vehicle__window vehicle__window--front"></span>
      <span class="vehicle__window vehicle__window--rear"></span>
      <span class="vehicle__lights"></span>
    </span>
  </button>
</template>

<style scoped>
.vehicle {
  position: absolute;
  z-index: 2;
  display: block;
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  touch-action: none;
  transition: left .18s cubic-bezier(.2,.85,.34,1), top .18s cubic-bezier(.2,.85,.34,1);
}

.vehicle:disabled { cursor: default; }
.vehicle.is-dragging { z-index: 5; transition: none; }
.vehicle__body {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border: 2px solid color-mix(in srgb, var(--vehicle-color), #173d44 24%);
  border-radius: 11px;
  background: var(--vehicle-color);
  box-shadow: inset 0 3px 0 rgb(255 255 255 / 35%), inset 0 -3px 0 rgb(16 38 45 / 18%), 0 3px 0 rgb(47 67 70 / 22%);
}

.vehicle.is-selected .vehicle__body { box-shadow: inset 0 0 0 3px #fff, inset 0 3px 0 rgb(255 255 255 / 35%), inset 0 -3px 0 rgb(16 38 45 / 18%), 0 0 0 3px #123d48; }
.vehicle.is-highlighted .vehicle__body { animation: solution-pulse 1s ease-in-out infinite; }
.vehicle.is-target .vehicle__body { border-color: #7a3b3d; }

.vehicle__stripe {
  position: absolute;
  top: 50%;
  left: 17%;
  right: 17%;
  height: 16%;
  transform: translateY(-50%);
  border-radius: 999px;
  background: rgb(255 255 255 / 72%);
}

.vehicle__window {
  position: absolute;
  top: 22%;
  bottom: 22%;
  width: 20%;
  border-radius: 4px;
  background: #193b4a;
  border: 1px solid rgb(255 255 255 / 40%);
}
.vehicle__window--front { right: 9%; }
.vehicle__window--rear { left: 9%; }
.vehicle__lights { position: absolute; top: 14%; bottom: 14%; right: 2px; width: 3px; border-radius: 99px; background: #ffe784; }

.vehicle.is-vertical .vehicle__stripe { top: 17%; bottom: 17%; left: 50%; right: auto; width: 16%; height: auto; transform: translateX(-50%); }
.vehicle.is-vertical .vehicle__window { left: 22%; right: 22%; width: auto; height: 20%; }
.vehicle.is-vertical .vehicle__window--front { top: 9%; bottom: auto; }
.vehicle.is-vertical .vehicle__window--rear { top: auto; bottom: 9%; }
.vehicle.is-vertical .vehicle__lights { top: 2px; right: 14%; left: 14%; width: auto; height: 3px; }

@keyframes solution-pulse { 50% { filter: brightness(1.15); transform: scale(1.025); } }
</style>
