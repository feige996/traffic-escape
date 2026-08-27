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
  staticDisplay?: boolean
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
  <component
    :is="staticDisplay ? 'span' : 'button'"
    class="vehicle"
    :class="[
      `is-${piece.axis}`,
      { 'is-target': piece.isTarget, 'is-selected': selected, 'is-highlighted': highlighted, 'is-dragging': dragging },
    ]"
    :style="pieceStyle"
    :type="staticDisplay ? undefined : 'button'"
    :aria-label="`${piece.id}${piece.isTarget ? '，目标车辆' : ''}`"
    :disabled="staticDisplay ? undefined : disabled"
    @pointerdown="emit('pointerdown', $event)"
  >
    <span class="vehicle__body" aria-hidden="true">
      <span class="vehicle__hood"></span>
      <span class="vehicle__cabin">
        <span class="vehicle__window vehicle__window--front"></span>
        <span class="vehicle__window vehicle__window--rear"></span>
      </span>
      <span class="vehicle__lights vehicle__lights--front"></span>
      <span class="vehicle__lights vehicle__lights--rear"></span>
    </span>
    <span class="vehicle__wheel vehicle__wheel--front-left" aria-hidden="true"></span>
    <span class="vehicle__wheel vehicle__wheel--front-right" aria-hidden="true"></span>
    <span class="vehicle__wheel vehicle__wheel--rear-left" aria-hidden="true"></span>
    <span class="vehicle__wheel vehicle__wheel--rear-right" aria-hidden="true"></span>
  </component>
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
  inset: 2px;
  overflow: visible;
  border: 2px solid color-mix(in srgb, var(--vehicle-color), #163b45 28%);
  border-radius: 18px 26px 26px 18px;
  background: var(--vehicle-color);
  clip-path: polygon(4% 13%, 68% 13%, 80% 1%, 93% 5%, 100% 24%, 100% 76%, 93% 95%, 80% 99%, 68% 87%, 4% 87%, 0 73%, 0 27%);
  box-shadow: inset 0 3px 0 rgb(255 255 255 / 32%), inset 0 -3px 0 rgb(16 38 45 / 20%), 0 3px 0 rgb(47 67 70 / 23%);
}

.vehicle.is-selected .vehicle__body { filter: drop-shadow(0 0 0 #fff) drop-shadow(0 0 3px #123d48); }
.vehicle.is-highlighted .vehicle__body { animation: solution-pulse 1s ease-in-out infinite; }
.vehicle.is-target .vehicle__body { border-color: #7a3b3d; }

.vehicle__hood {
  position: absolute;
  top: 22%;
  right: 7%;
  bottom: 22%;
  width: 24%;
  border-radius: 7px 15px 15px 7px;
  background: rgb(255 255 255 / 15%);
  border-left: 1px solid rgb(16 45 53 / 22%);
}

.vehicle__cabin {
  position: absolute;
  top: 19%;
  right: 30%;
  bottom: 19%;
  left: 25%;
  overflow: hidden;
  border: 2px solid rgb(223 245 242 / 58%);
  border-radius: 12px 14px 14px 12px;
  background: #234b5b;
}
.vehicle__window { position: absolute; top: 0; bottom: 0; width: 47%; background: #75a7b4; opacity: .92; }
.vehicle__window--front { right: 0; border-radius: 0 9px 9px 0; }
.vehicle__window--rear { left: 0; border-right: 2px solid rgb(218 245 241 / 52%); border-radius: 9px 0 0 9px; }

.vehicle__lights { position: absolute; z-index: 2; top: 28%; bottom: 28%; width: 4px; border-radius: 99px; }
.vehicle__lights--front { right: 2px; background: #fff2a0; }
.vehicle__lights--rear { left: 2px; background: #f15f53; }

.vehicle__wheel {
  position: absolute;
  z-index: 3;
  width: 10%;
  height: 17%;
  border: 2px solid #172a31;
  border-radius: 5px;
  background: #33434a;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 24%);
}
.vehicle__wheel--front-left { top: -4%; right: 16%; }
.vehicle__wheel--front-right { right: 16%; bottom: -4%; }
.vehicle__wheel--rear-left { top: -4%; left: 16%; }
.vehicle__wheel--rear-right { bottom: -4%; left: 16%; }

.vehicle.is-vertical .vehicle__body {
  border-radius: 26px 26px 18px 18px;
  clip-path: polygon(13% 96%, 13% 32%, 1% 20%, 5% 7%, 24% 0, 76% 0, 95% 7%, 99% 20%, 87% 32%, 87% 96%, 73% 100%, 27% 100%);
}
.vehicle.is-vertical .vehicle__hood { top: 7%; right: 22%; bottom: auto; left: 22%; width: auto; height: 24%; border: 0; border-bottom: 1px solid rgb(16 45 53 / 22%); border-radius: 15px 15px 7px 7px; }
.vehicle.is-vertical .vehicle__cabin { top: 29%; right: 19%; bottom: 25%; left: 19%; border-radius: 14px 14px 12px 12px; }
.vehicle.is-vertical .vehicle__window { right: 0; left: 0; width: auto; height: 47%; }
.vehicle.is-vertical .vehicle__window--front { top: 0; bottom: auto; border-radius: 9px 9px 0 0; }
.vehicle.is-vertical .vehicle__window--rear { top: auto; bottom: 0; border-top: 2px solid rgb(218 245 241 / 52%); border-right: 0; border-radius: 0 0 9px 9px; }
.vehicle.is-vertical .vehicle__lights { top: 2px; right: 28%; bottom: auto; left: 28%; width: auto; height: 4px; }
.vehicle.is-vertical .vehicle__lights--rear { top: auto; right: 28%; bottom: 2px; left: 28%; }
.vehicle.is-vertical .vehicle__wheel { width: 17%; height: 10%; }
.vehicle.is-vertical .vehicle__wheel--front-left { top: 16%; right: -4%; }
.vehicle.is-vertical .vehicle__wheel--front-right { top: 16%; bottom: auto; left: -4%; }
.vehicle.is-vertical .vehicle__wheel--rear-left { top: auto; right: -4%; bottom: 16%; }
.vehicle.is-vertical .vehicle__wheel--rear-right { right: auto; bottom: 16%; left: -4%; }

@keyframes solution-pulse { 50% { filter: brightness(1.15); transform: scale(1.025); } }
</style>
