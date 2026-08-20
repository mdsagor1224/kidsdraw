<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProfileStore } from '../stores/profile'
import { useDrawingsStore } from '../stores/drawings'
import { MILESTONES } from '../data/milestones'
import ProgressCard from '../components/ProgressCard.vue'
import DrawingCard from '../components/DrawingCard.vue'
import CategoryCard from '../components/CategoryCard.vue'
import AchievementCard from '../components/AchievementCard.vue'

const profile = useProfileStore()
const drawingsStore = useDrawingsStore()
const router = useRouter()

const featuredDrawing = computed(() => {
  const list = drawingsStore.catalog.filter((d) => drawingsStore.isUnlocked(d) && !drawingsStore.isCompleted(d.id))
  if (!list.length) return drawingsStore.catalog[0]
  const dayIndex = new Date().getDate() % list.length
  return list[dayIndex]
})

const recentCompleted = computed(() => {
  return [...profile.completedDrawings]
    .slice(-6)
    .reverse()
    .map((id) => drawingsStore.catalog.find((d) => d.id === id))
    .filter(Boolean)
})

const shortcutCategories = computed(() => drawingsStore.categories.slice(0, 4))

const nextBadges = computed(() =>
  MILESTONES.filter((m) => !profile.unlockedBadges.includes(m.id)).slice(0, 3)
)

function continueDrawing() {
  if (featuredDrawing.value) router.push({ name: 'draw', params: { id: featuredDrawing.value.id } })
}
</script>

<template>
  <div class="screen home">
    <div class="hero">
      <div class="hero-top container">
        <div class="profile-chip" @click="router.push({ name: 'profile' })">
          <img v-if="profile.photo" :src="profile.photo" class="avatar-img" alt="" />
          <span v-else class="avatar-emoji">{{ profile.avatar }}</span>
        </div>
        <div class="greet">
          <p class="hi">Hello, {{ profile.name }}! 👋</p>
          <p class="sub">Ready to create something amazing?</p>
        </div>
        <div class="streak-chip">🔥 {{ profile.streak }}</div>
      </div>
    </div>

    <div class="container content">
      <ProgressCard
        :done="profile.completedCount"
        :total="profile.totalDrawings"
        :percent="profile.progressPercent"
      />

      <div class="stat-row">
        <div class="stat-pill">⭐ {{ profile.stars }} Stars</div>
        <div class="stat-pill">🎯 Level {{ profile.level }}</div>
        <div class="stat-pill">🔥 {{ profile.streak }}-Day Streak</div>
      </div>

      <button class="btn btn-primary btn-block continue-btn" @click="continueDrawing">
        🎨 Continue Drawing
      </button>

      <section v-if="featuredDrawing" class="featured-section">
        <p class="section-title">✨ Drawing of the Day</p>
        <div class="featured-card" :style="{ '--accent': featuredDrawing.categoryColor }">
          <div class="featured-thumb" v-html="featuredDrawing.svg"></div>
          <div class="featured-info">
            <p class="featured-name">{{ featuredDrawing.name }}</p>
            <p class="featured-cat">{{ featuredDrawing.categoryIcon }} {{ featuredDrawing.categoryName }}</p>
            <button class="btn btn-secondary" @click="continueDrawing">Start Drawing →</button>
          </div>
        </div>
      </section>

      <section class="shortcuts">
        <p class="section-title">📚 Categories</p>
        <div class="grid-cards small">
          <CategoryCard v-for="c in shortcutCategories" :key="c.slug" :category="c" />
        </div>
      </section>

      <section v-if="recentCompleted.length" class="recent">
        <p class="section-title">🖼️ Recently Completed</p>
        <div class="scroll-x">
          <div v-for="d in recentCompleted" :key="d.id" class="recent-item">
            <DrawingCard :drawing="d" />
          </div>
        </div>
      </section>

      <section class="badges">
        <p class="section-title">🏅 Next Achievements</p>
        <div class="grid-cards small">
          <AchievementCard
            v-for="m in nextBadges"
            :key="m.id"
            :milestone="m"
            :unlocked="false"
            :progress="profile.completedCount"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.hero {
  background: var(--gradient-hero);
  padding-top: 18px;
  padding-bottom: 44px;
  border-radius: 0 0 32px 32px;
}
.hero-top {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
}
.profile-chip {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: rgba(255,255,255,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  overflow: hidden;
  border: 2px solid rgba(255,255,255,0.5);
  flex-shrink: 0;
}
.avatar-img { width: 100%; height: 100%; object-fit: cover; }
.greet { flex: 1; }
.hi { font-family: var(--font-display); font-weight: 800; font-size: 1.05rem; }
.sub { font-size: 0.78rem; opacity: 0.9; font-weight: 700; margin-top: 2px; }
.streak-chip {
  background: rgba(255,255,255,0.25);
  padding: 6px 12px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.85rem;
}

.content { margin-top: -30px; display: flex; flex-direction: column; gap: 22px; }

.stat-row { display: flex; gap: 8px; flex-wrap: wrap; }
.stat-pill {
  background: white;
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.78rem;
  box-shadow: var(--shadow-card);
}

.continue-btn { font-size: 1.05rem; }

.featured-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: color-mix(in srgb, var(--accent) 12%, white);
  border-radius: var(--radius-lg);
  padding: 14px;
  box-shadow: var(--shadow-card);
}
.featured-thumb {
  width: 90px;
  height: 90px;
  flex-shrink: 0;
  background: white;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}
.featured-thumb :deep(svg) { width: 80%; height: 80%; }
.featured-name { font-family: var(--font-display); font-weight: 800; font-size: 1.05rem; }
.featured-cat { font-size: 0.78rem; color: var(--ink-soft); font-weight: 700; margin: 2px 0 10px; }

.grid-cards.small { grid-template-columns: repeat(4, 1fr); gap: 10px; }
@media (max-width: 420px) {
  .grid-cards.small { grid-template-columns: repeat(2, 1fr); }
}

.recent-item { min-width: 132px; scroll-snap-align: start; }
</style>
