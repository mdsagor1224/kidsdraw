<script setup>
import { useRouter } from 'vue-router'
import { useProfileStore } from '../stores/profile'
import { MILESTONES } from '../data/milestones'
import AppHeader from '../components/AppHeader.vue'
import AchievementCard from '../components/AchievementCard.vue'

const profile = useProfileStore()
const router = useRouter()

function openCertificate(id) {
  router.push({ name: 'certificate', params: { id } })
}
</script>

<template>
  <div class="screen">
    <AppHeader title="🏆 Awards" gradient />
    <div class="container">
      <div class="stat-strip">
        <div class="stat"><span class="num">{{ profile.stars }}</span><span class="lbl">Stars</span></div>
        <div class="stat"><span class="num">{{ profile.level }}</span><span class="lbl">Level</span></div>
        <div class="stat"><span class="num">{{ profile.completedCount }}</span><span class="lbl">Drawings</span></div>
      </div>

      <p class="section-title">🏅 Badges</p>
      <div class="grid-cards">
        <AchievementCard
          v-for="m in MILESTONES" :key="m.id"
          :milestone="m"
          :unlocked="profile.unlockedBadges.includes(m.id)"
          :progress="profile.completedCount"
        />
      </div>

      <p class="section-title" style="margin-top: 24px">📜 Certificates</p>
      <div v-if="profile.unlockedCertificates.length" class="cert-list">
        <button
          v-for="id in profile.unlockedCertificates" :key="id"
          class="cert-card"
          @click="openCertificate(id)"
        >
          <span class="cert-icon">🏆</span>
          <div>
            <p class="cert-title">{{ MILESTONES.find(m => m.id === id)?.title }}</p>
            <p class="cert-sub">Tap to view certificate</p>
          </div>
          <span class="chev">→</span>
        </button>
      </div>
      <div v-else class="empty-state">
        <p>Complete 100 drawings to unlock your first certificate! 🎓</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stat-strip {
  display: flex;
  justify-content: space-around;
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-card);
  margin-bottom: 20px;
}
.stat { display: flex; flex-direction: column; align-items: center; }
.num { font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; color: var(--purple); }
.lbl { font-size: 0.72rem; color: var(--ink-soft); font-weight: 700; }

.cert-list { display: flex; flex-direction: column; gap: 10px; }
.cert-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--gradient-sun);
  color: white;
  padding: 14px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  text-align: left;
}
.cert-icon { font-size: 1.8rem; }
.cert-title { font-weight: 800; }
.cert-sub { font-size: 0.75rem; opacity: 0.9; }
.chev { margin-left: auto; font-size: 1.2rem; }
</style>
