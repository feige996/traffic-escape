<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  icon: Component
  label: string
  disabled?: boolean
  active?: boolean
  tone?: 'default' | 'accent' | 'danger'
  iconPlacement?: 'start' | 'end'
}>()
</script>

<template>
  <button
    class="icon-button"
    :class="[`is-${tone ?? 'default'}`, { 'is-active': active, 'is-icon-end': iconPlacement === 'end' }]"
    type="button"
    :aria-label="label"
    :title="label"
    :disabled="disabled"
  >
    <component :is="icon" :size="20" :stroke-width="2.2" aria-hidden="true" />
    <span class="icon-button__label"><slot>{{ label }}</slot></span>
  </button>
</template>

<style scoped>
.icon-button {
  min-height: 42px;
  border: 1px solid #c6d7d2;
  border-radius: 7px;
  background: #fff;
  color: #23515d;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-size: 14px;
  font-weight: 700;
  transition: background .16s ease, border-color .16s ease, transform .16s ease;
}

.icon-button:hover:not(:disabled) { border-color: #2a9196; background: #f1fbf9; }
.icon-button:active:not(:disabled) { transform: translateY(1px); }
.icon-button:disabled { cursor: not-allowed; opacity: .45; }
.icon-button.is-accent { border-color: #176f79; background: #176f79; color: #fff; }
.icon-button.is-accent:hover:not(:disabled) { background: #115d65; }
.icon-button.is-danger { color: #b94a48; }
.icon-button.is-active { box-shadow: inset 0 0 0 2px #22a1a8; }
.icon-button.is-icon-end > svg { order: 1; }

@media (max-width: 560px) {
  .icon-button { min-width: 44px; padding: 0 10px; }
}
</style>
