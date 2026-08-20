<script setup>
defineProps({
  childName: String,
  drawingName: String,
  earnedStars: Number,
  earnedXp: Number,
  leveledUp: Boolean,
  newLevel: Number,
  newBadges: { type: Array, default: () => [] },
  hasNext: Boolean
})
const emit = defineEmits(['next', 'again', 'home'])
</script>

<template>
  <div class="overlay">
    <div class="modal pop-in">
      <div class="stars-row">
        <span v-for="n in earnedStars" :key="n" class="star bounce-in" :style="{ animationDelay: n * 0.1 + 's' }">⭐</span>
      </div>
      <h2 class="title">Amazing Job, {{ childName }}! 🎉</h2>
      <p class="sub">You finished the {{ drawingName }} drawing!</p>

      <div class="rewards">
        <div class="reward-pill">✨ +{{ earnedXp }} XP</div>
        <div class="reward-pill">⭐ +{{ earnedStars }} Stars</div>
        <div v-if="leveledUp" class="reward-pill level">🎯 Level {{ newLevel }}!</div>
      </div>

      <div v-if="newBadges.length" class="badge-unlocks">
        <p class="badge-heading">New Badge{{ newBadges.length > 1 ? 's' : '' }} Unlocked!</p>
        <div class="badge-list">
          <div v-for="b in newBadges" :key="b.id" class="badge-chip">
            <span>{{ b.icon }}</span>{{ b.title }}
          </div>
        </div>
      </div>

      <div class="actions">
        <button v-if="hasNext" class="btn btn-primary btn-block" @click="emit('next')">Next Drawing →</button>
        <div class="row-2">
          <button class="btn btn-secondary" @click="emit('again')">Draw Again</button>
          <button class="btn btn-secondary" @click="emit('home')">Go Home</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(43, 37, 69, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 150;
  padding: 20px;
}
.modal {
  background: white;
  border-radius: var(--radius-xl);
  padding: 28px 24px;
  max-width: 380px;
  width: 100%;
  text-align: center;
  box-shadow: 0 30px 60px -20px rgba(0,0,0,0.4);
}
.stars-row { font-size: 1.8rem; margin-bottom: 8px; }
.star { display: inline-block; margin: 0 2px; }
.title { font-size: 1.4rem; }
.sub { color: var(--ink-soft); font-weight: 700; margin: 8px 0 16px; }

.rewards { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 12px; }
.reward-pill {
  background: var(--surface-soft);
  color: var(--purple);
  font-weight: 800;
  font-size: 0.8rem;
  padding: 8px 14px;
  border-radius: 999px;
}
.reward-pill.level { background: var(--gradient-sun); color: white; }

.badge-unlocks { margin-bottom: 16px; }
.badge-heading { font-weight: 800; font-size: 0.8rem; color: var(--ink-soft); margin-bottom: 6px; }
.badge-list { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }
.badge-chip {
  display: flex; align-items: center; gap: 4px;
  background: var(--gradient-hero); color: white;
  padding: 6px 12px; border-radius: 999px; font-weight: 800; font-size: 0.75rem;
}

.actions { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
.row-2 { display: flex; gap: 10px; }
.row-2 .btn { flex: 1; }
</style>
