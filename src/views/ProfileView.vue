<script setup>
import { ref } from 'vue'
import { useProfileStore } from '../stores/profile'
import { useSettingsStore } from '../stores/settings'
import { startBackgroundMusic, stopBackgroundMusic } from '../utils/audio'
import AppHeader from '../components/AppHeader.vue'

const profile = useProfileStore()
const settings = useSettingsStore()
const fileInput = ref(null)
const editingName = ref(false)
const nameDraft = ref(profile.name)

function pickPhoto(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => profile.updateProfile({ photo: reader.result })
  reader.readAsDataURL(file)
}
function chooseAvatar(a) {
  profile.updateProfile({ avatar: a, photo: null })
}
function saveName() {
  profile.updateProfile({ name: nameDraft.value.trim() || profile.name })
  editingName.value = false
}
function toggleMusic() {
  settings.toggleMusic()
  if (settings.musicOn) startBackgroundMusic(settings.volume)
  else stopBackgroundMusic()
}
function confirmReset() {
  if (confirm('This will erase all drawings and progress. Are you sure?')) {
    profile.resetProgress()
  }
}
</script>

<template>
  <div class="screen">
    <AppHeader title="👤 Profile" gradient />
    <div class="container">
      <div class="profile-top card">
        <div class="avatar-preview">
          <img v-if="profile.photo" :src="profile.photo" class="photo-img" alt="" />
          <span v-else>{{ profile.avatar }}</span>
        </div>
        <button class="btn btn-secondary" @click="fileInput.click()">📷 Change Photo</button>
        <input ref="fileInput" type="file" accept="image/*" class="hidden-input" @change="pickPhoto" />

        <div class="avatar-grid">
          <button
            v-for="a in profile.availableAvatars" :key="a"
            class="avatar-choice" :class="{ selected: profile.avatar === a && !profile.photo }"
            @click="chooseAvatar(a)"
          >{{ a }}</button>
        </div>

        <div class="name-row">
          <template v-if="editingName">
            <input v-model="nameDraft" class="name-input" maxlength="20" />
            <button class="btn btn-primary small" @click="saveName">Save</button>
          </template>
          <template v-else>
            <p class="name-display">{{ profile.name }}</p>
            <button class="edit-btn" @click="editingName = true; nameDraft = profile.name">✏️</button>
          </template>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card"><span class="num">{{ profile.completedCount }}</span><span class="lbl">Drawings Done</span></div>
        <div class="stat-card"><span class="num">{{ profile.stars }}</span><span class="lbl">Stars</span></div>
        <div class="stat-card"><span class="num">{{ profile.level }}</span><span class="lbl">Level</span></div>
        <div class="stat-card"><span class="num">{{ profile.unlockedBadges.length }}</span><span class="lbl">Badges</span></div>
      </div>

      <p class="section-title">🔊 Sound Settings</p>
      <div class="card settings-card">
        <div class="setting-row">
          <span>🎵 Background Music</span>
          <button class="toggle" :class="{ on: settings.musicOn }" @click="toggleMusic">
            <span class="knob"></span>
          </button>
        </div>
        <div class="setting-row">
          <span>🔔 Sound Effects</span>
          <button class="toggle" :class="{ on: settings.soundEffectsOn }" @click="settings.toggleSoundEffects">
            <span class="knob"></span>
          </button>
        </div>
        <div class="setting-row">
          <span>🔈 Volume</span>
          <input
            type="range" min="0" max="1" step="0.05" :value="settings.volume"
            @input="settings.setVolume(Number($event.target.value))"
          />
        </div>
      </div>

      <button class="reset-btn" @click="confirmReset">🗑️ Reset All Progress</button>
    </div>
  </div>
</template>

<style scoped>
.profile-top { text-align: center; }
.avatar-preview {
  width: 88px; height: 88px; border-radius: 50%;
  background: var(--surface-soft);
  display: flex; align-items: center; justify-content: center;
  font-size: 2.6rem; margin: 0 auto 12px; overflow: hidden;
  border: 4px solid var(--pink);
}
.photo-img { width: 100%; height: 100%; object-fit: cover; }
.hidden-input { display: none; }

.avatar-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin: 16px 0; }
.avatar-choice { font-size: 1.4rem; padding: 8px 0; border-radius: 12px; background: var(--surface-soft); }
.avatar-choice.selected { background: var(--gradient-sun); transform: scale(1.1); }

.name-row { display: flex; align-items: center; justify-content: center; gap: 8px; }
.name-display { font-family: var(--font-display); font-weight: 800; font-size: 1.2rem; }
.edit-btn { font-size: 1rem; }
.name-input {
  padding: 10px 14px; border-radius: 12px; border: 2px solid var(--surface-soft);
  font-weight: 700; font-family: var(--font-body);
}
.btn.small { padding: 10px 16px; min-height: auto; }

.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 20px 0; }
.stat-card {
  background: white; border-radius: var(--radius-md); padding: 12px 4px;
  text-align: center; box-shadow: var(--shadow-card);
  display: flex; flex-direction: column;
}
.num { font-family: var(--font-display); font-weight: 800; color: var(--purple); font-size: 1.15rem; }
.lbl { font-size: 0.6rem; color: var(--ink-soft); font-weight: 700; margin-top: 2px; }

.settings-card { display: flex; flex-direction: column; gap: 16px; }
.setting-row { display: flex; align-items: center; justify-content: between; justify-content: space-between; font-weight: 700; gap: 12px; }
.setting-row input[type="range"] { flex: 1; max-width: 140px; accent-color: var(--purple); }

.toggle {
  width: 46px; height: 26px; border-radius: 999px; background: var(--surface-soft);
  position: relative; flex-shrink: 0;
}
.toggle.on { background: var(--gradient-hero); }
.knob {
  position: absolute; top: 3px; left: 3px; width: 20px; height: 20px;
  border-radius: 50%; background: white; transition: transform 0.2s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
}
.toggle.on .knob { transform: translateX(20px); }

.reset-btn {
  display: block; width: 100%; text-align: center; margin: 24px 0 12px;
  color: #DC2626; font-weight: 800; font-size: 0.85rem; padding: 12px;
}
</style>
