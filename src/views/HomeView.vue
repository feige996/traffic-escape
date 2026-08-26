<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ArrowRight, Play, RotateCcw } from '@lucide/vue'
import { levels } from '../data/levels'
import { useGameStore } from '../stores/game'

const game = useGameStore()
const completionRate = computed(() => `${game.completedCount} / ${levels.length}`)

onMounted(() => {
  void game.hydrate()
})

function difficultyClass(difficulty: string | undefined): string {
  return `difficulty-${difficulty ?? '入门'}`
}
</script>

<template>
  <main class="home-page">
    <header class="home-header">
      <RouterLink class="brand" to="/" aria-label="停车场突围首页">
        <span class="brand-mark"><i></i><i></i><i></i></span>
        <span>停车场突围</span>
      </RouterLink>
      <div class="progress-summary" aria-label="通关进度">
        <span>已通关</span>
        <strong>{{ completionRate }}</strong>
      </div>
    </header>

    <section class="intro" aria-labelledby="game-title">
      <div>
        <p class="section-kicker">TRAFFIC ESCAPE</p>
        <h1 id="game-title">为白车让出一条路</h1>
        <p class="intro-copy">移动横向与纵向车辆，让目标车从右侧出口离开。一次连续滑动，计为一步。</p>
      </div>
      <RouterLink class="primary-launch" :to="{ name: 'play', params: { id: levels[0]?.id } }">
        <Play :size="19" fill="currentColor" aria-hidden="true" />
        开始挑战
      </RouterLink>
    </section>

    <section class="levels" aria-labelledby="levels-title">
      <div class="section-heading">
        <div>
          <p class="section-kicker">关卡选择</p>
          <h2 id="levels-title">12 个原创停车难题</h2>
        </div>
        <span class="hint">出口始终在右侧</span>
      </div>

      <div class="level-grid">
        <RouterLink
          v-for="(level, index) in levels"
          :key="level.id"
          class="level-item"
          :to="{ name: 'play', params: { id: level.id } }"
        >
          <div class="level-topline">
            <span class="level-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="difficulty" :class="difficultyClass(level.difficulty)">{{ level.difficulty }}</span>
          </div>
          <strong>{{ level.name }}</strong>
          <div class="level-meta">
            <span v-if="game.getProgress(level.id)?.completed"><RotateCcw :size="14" aria-hidden="true" /> 已通关</span>
            <span v-else>等待突围</span>
            <span v-if="game.getProgress(level.id)?.best">最佳 {{ game.getProgress(level.id)?.best?.moves.length }} 步</span>
            <ArrowRight v-else :size="17" aria-hidden="true" />
          </div>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-page { min-height: 100svh; background: #eef5f3; }
.home-header, .intro, .levels { width: min(1180px, calc(100% - 48px)); margin: 0 auto; }
.home-header { height: 72px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #d4e3df; }
.brand { display: inline-flex; align-items: center; gap: 10px; color: #1d4c58; font-size: 17px; font-weight: 850; letter-spacing: 0; text-decoration: none; }
.brand-mark { display: grid; grid-template-columns: repeat(3, 6px); gap: 3px; padding: 6px; border-radius: 5px; background: #e95e4c; }
.brand-mark i { display: block; width: 6px; height: 13px; border-radius: 3px; background: #fff2c7; }
.brand-mark i:nth-child(2) { background: #254f5c; }
.progress-summary { display: flex; align-items: baseline; gap: 8px; color: #527875; font-size: 13px; }
.progress-summary strong { color: #1d4c58; font-size: 17px; font-variant-numeric: tabular-nums; }

.intro { display: flex; align-items: end; justify-content: space-between; gap: 36px; padding: 64px 0 48px; }
.section-kicker { margin: 0 0 9px; color: #27848b; font-size: 12px; font-weight: 850; letter-spacing: 0; }
h1, h2 { margin: 0; color: #183e4a; letter-spacing: 0; }
h1 { max-width: 680px; font-size: 42px; line-height: 1.14; }
h2 { font-size: 22px; }
.intro-copy { max-width: 620px; margin: 16px 0 0; color: #52716f; font-size: 16px; line-height: 1.7; }
.primary-launch { min-width: 138px; min-height: 46px; border-radius: 7px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #e55748; color: #fff; font-size: 15px; font-weight: 800; text-decoration: none; box-shadow: 0 6px 0 #b63d35; transition: transform .16s ease, box-shadow .16s ease; }
.primary-launch:hover { transform: translateY(-2px); box-shadow: 0 8px 0 #b63d35; }
.primary-launch:active { transform: translateY(2px); box-shadow: 0 4px 0 #b63d35; }

.levels { padding-bottom: 54px; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 18px; }
.hint { color: #6b8581; font-size: 13px; }
.level-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid #cddeda; border-left: 1px solid #cddeda; }
.level-item { min-height: 154px; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; border-right: 1px solid #cddeda; border-bottom: 1px solid #cddeda; background: #f9fcfb; color: #234c56; text-decoration: none; transition: background .16s ease, transform .16s ease; }
.level-item:hover { position: relative; z-index: 1; background: #fff; outline: 2px solid #26919a; transform: translateY(-2px); }
.level-topline, .level-meta { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.level-number { color: #6b8984; font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; }
.difficulty { border-radius: 4px; padding: 3px 7px; font-size: 11px; font-weight: 800; }
.difficulty-入门 { background: #d8f0e0; color: #34764f; }.difficulty-简单 { background: #d7ebf3; color: #326e80; }.difficulty-进阶 { background: #fff0c6; color: #97690d; }.difficulty-挑战 { background: #f6dcd7; color: #a54a3f; }
.level-item > strong { font-size: 18px; }
.level-meta { color: #64827e; font-size: 12px; }.level-meta span { display: inline-flex; align-items: center; gap: 4px; }

@media (max-width: 840px) { .level-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 620px) {
  .home-header, .intro, .levels { width: min(100% - 28px, 1180px); }
  .home-header { height: 60px; }
  .brand { font-size: 15px; }.progress-summary span { display: none; }
  .intro { align-items: start; flex-direction: column; gap: 24px; padding: 40px 0 34px; }
  h1 { font-size: 31px; }.intro-copy { font-size: 14px; }.primary-launch { width: 100%; }
  .level-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }.level-item { min-height: 130px; padding: 14px; }.level-item > strong { font-size: 16px; }
  .section-heading { align-items: start; flex-direction: column; gap: 7px; }.hint { font-size: 12px; }
}
</style>
