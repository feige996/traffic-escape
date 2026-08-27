<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Play, RotateCcw } from '@lucide/vue'
import { levels } from '../data/levels'
import { useGameStore } from '../stores/game'
import BoardThumbnail from '../components/BoardThumbnail.vue'

const game = useGameStore()
const route = useRoute()
const router = useRouter()
const difficultyOrder = ['入门', '简单', '进阶', '挑战', '大师'] as const
type Difficulty = typeof difficultyOrder[number]

function isDifficulty(value: unknown): value is Difficulty {
  return typeof value === 'string' && difficultyOrder.includes(value as Difficulty)
}

const selectedDifficulty = ref<Difficulty>(isDifficulty(route.query.difficulty) ? route.query.difficulty : '入门')
const completionRate = computed(() => `${game.completedCount} / ${levels.length}`)
const visibleLevels = computed(() => levels.filter((level) => level.difficulty === selectedDifficulty.value))

onMounted(() => {
  void game.hydrate()
})

watch(() => route.query.difficulty, (value) => {
  if (isDifficulty(value)) selectedDifficulty.value = value
})

function selectDifficulty(difficulty: Difficulty): void {
  selectedDifficulty.value = difficulty
  void router.replace({ query: { ...route.query, difficulty } })
}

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
      <RouterLink class="primary-launch" :to="{ name: 'play', params: { id: visibleLevels[0]?.id ?? levels[0]?.id } }">
        <Play :size="19" fill="currentColor" aria-hidden="true" />
        开始挑战
      </RouterLink>
    </section>

    <section class="levels" aria-labelledby="levels-title">
      <div class="section-heading">
        <div>
          <p class="section-kicker">关卡选择</p>
          <h2 id="levels-title">40 个原创停车难题</h2>
        </div>
        <span class="hint">每个难度 8 关，出口始终在右侧</span>
      </div>

      <div class="difficulty-tabs" role="tablist" aria-label="选择难度">
        <button
          v-for="difficulty in difficultyOrder"
          :id="`difficulty-${difficulty}`"
          :key="difficulty"
          class="difficulty-tab"
          :class="{ 'is-active': difficulty === selectedDifficulty }"
          type="button"
          role="tab"
          :aria-selected="difficulty === selectedDifficulty"
          :aria-controls="`levels-${difficulty}`"
          @click="selectDifficulty(difficulty)"
        >
          {{ difficulty }}
          <span>8</span>
        </button>
      </div>

      <div :id="`levels-${selectedDifficulty}`" class="level-grid" role="tabpanel" :aria-labelledby="`difficulty-${selectedDifficulty}`">
        <RouterLink
          v-for="(level, index) in visibleLevels"
          :key="level.id"
          class="level-item"
          :to="{ name: 'play', params: { id: level.id } }"
        >
          <div class="level-topline">
            <span class="level-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="difficulty" :class="difficultyClass(level.difficulty)">{{ level.difficulty }}</span>
          </div>
          <BoardThumbnail :puzzle="level" />
          <div class="level-title">
            <strong>{{ level.name }}</strong>
          </div>
          <div class="level-meta">
            <span v-if="game.getProgress(level.id)?.completed"><RotateCcw :size="14" aria-hidden="true" /> 已通关</span>
            <span v-else>等待突围</span>
            <span v-if="game.getProgress(level.id)?.best">最佳 {{ game.getProgress(level.id)?.best?.moves.length }} 步</span>
            <span v-else>最短 {{ level.metrics?.minMoves }} 步</span>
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
.difficulty-tabs { display: flex; gap: 3px; margin-bottom: 18px; padding-bottom: 1px; border-bottom: 1px solid #cddeda; overflow-x: auto; scrollbar-width: thin; }
.difficulty-tab { flex: 0 0 auto; min-height: 42px; padding: 0 16px; border: 0; border-bottom: 3px solid transparent; background: transparent; color: #668580; font-size: 14px; font-weight: 800; transition: color .16s ease, border-color .16s ease, background .16s ease; }
.difficulty-tab:hover { background: #e1eeeb; color: #1d4c58; }.difficulty-tab.is-active { border-bottom-color: #e25749; color: #1d4c58; }
.difficulty-tab span { margin-left: 6px; color: #7c9792; font-size: 11px; font-variant-numeric: tabular-nums; }
.difficulty-tab.is-active span { color: #d65345; }
.level-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.level-item { min-height: 258px; padding: 14px; display: grid; grid-template-rows: auto minmax(0, 1fr) auto auto; gap: 10px; border: 1px solid #cddeda; border-radius: 7px; background: #f9fcfb; color: #234c56; text-decoration: none; box-shadow: 0 2px 0 rgb(31 82 84 / 5%); transition: background .16s ease, border-color .16s ease, transform .16s ease, box-shadow .16s ease; }
.level-item:hover { position: relative; z-index: 1; background: #fff; outline: 2px solid #26919a; transform: translateY(-2px); }
.level-topline, .level-meta { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.level-number { color: #6b8984; font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; }
.difficulty { border-radius: 4px; padding: 3px 7px; font-size: 11px; font-weight: 800; }
.difficulty-入门 { background: #d8f0e0; color: #34764f; }.difficulty-简单 { background: #d7ebf3; color: #326e80; }.difficulty-进阶 { background: #fff0c6; color: #97690d; }.difficulty-挑战 { background: #f6dcd7; color: #a54a3f; }.difficulty-大师 { background: #e9dff2; color: #704b85; }
.level-title { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }.level-title strong { min-width: 0; overflow: hidden; font-size: 16px; text-overflow: ellipsis; white-space: nowrap; }
.level-meta { color: #64827e; font-size: 12px; }.level-meta span { display: inline-flex; align-items: center; gap: 4px; }

@media (max-width: 840px) { .level-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 620px) {
  .home-header, .intro, .levels { width: min(100% - 28px, 1180px); }
  .home-header { height: 60px; }
  .brand { font-size: 15px; }.progress-summary span { display: none; }
  .intro { align-items: start; flex-direction: column; gap: 24px; padding: 40px 0 34px; }
  h1 { font-size: 31px; }.intro-copy { font-size: 14px; }.primary-launch { width: 100%; }
  .difficulty-tabs { margin-right: -14px; padding-right: 14px; }.difficulty-tab { min-height: 40px; padding: 0 14px; font-size: 13px; }
  .level-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }.level-item { min-height: 208px; padding: 10px; gap: 8px; }.level-title strong { font-size: 14px; }.difficulty { padding: 2px 5px; font-size: 10px; }
  .section-heading { align-items: start; flex-direction: column; gap: 7px; }.hint { font-size: 12px; }
}
</style>
