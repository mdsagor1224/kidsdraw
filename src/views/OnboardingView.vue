<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProfileStore } from '../stores/profile'

const profile = useProfileStore()
const router = useRouter()

const step = ref(profile.isSetupComplete ? 2 : 1)
const name = ref(profile.name || '')
const avatar = ref(profile.avatar || profile.availableAvatars[0])
const photo = ref(profile.photo || null)
const fileInput = ref(null)

function pickPhoto(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    photo.value = reader.result
  }
  reader.readAsDataURL(file)
}

function chooseAvatar(a) {
  avatar.value = a
  photo.value = null
}

function finish() {
  profile.setupProfile({ name: name.value, avatar: avatar.value, photo: photo.value })
  router.replace({ name: 'home' })
}
</script>

<template>
  <div class="onboarding">
    <div class="deco deco-a">🖍️</div>
    <div class="deco deco-b">🎨</div>
    <div class="deco deco-c">⭐</div>

    <div class="card-wrap pop-in">
      <template v-if="step === 1">
        <h1 class="headline">Welcome to<br /><span>KidsDraw!</span></h1>
        <p class="lede">Let's set up your very own creative profile ✨</p>

        <div class="avatar-preview">
          <img v-if="photo" :src="photo" alt="Profile" class="photo-img" />
          <span v-else class="avatar-emoji">{{ avatar }}</span>
        </div>

        <button class="btn btn-secondary btn-block" @click="fileInput.click()">📷 Upload a Photo</button>
        <input ref="fileInput" type="file" accept="image/*" class="hidden-input" @change="pickPhoto" />

        <p class="or-text">or choose a cute avatar</p>
        <div class="avatar-grid">
          <button
            v-for="a in profile.availableAvatars"
            :key="a"
            class="avatar-choice"
            :class="{ selected: avatar === a && !photo }"
            @click="chooseAvatar(a)"
          >{{ a }}</button>
        </div>

        <label class="name-label">What's your name?</label>
        <input v-model="name" type="text" placeholder="Type your name" class="name-input" maxlength="20" />

        <button class="btn btn-primary btn-block" :disabled="!name.trim()" @click="step = 2">
          Continue →
        </button>
      </template>

      <template v-else>
        <div class="avatar-preview big float">
          <img v-if="photo" :src="photo" alt="Profile" class="photo-img" />
          <span v-else class="avatar-emoji">{{ avatar }}</span>
        </div>
        <h1 class="headline">Hello, {{ name || profile.name }}! 👋</h1>
        <p class="lede">Ready to create something amazing?</p>
        <button class="btn btn-primary btn-block" @click="finish">Start My Drawing Journey 🎨</button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.onboarding {
  min-height: 100dvh;
  background: var(--gradient-hero);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  position: relative;
  overflow: hidden;
}
.deco {
  position: absolute;
  font-size: 2.4rem;
  opacity: 0.5;
  animation: floaty 4s ease-in-out infinite;
}
.deco-a { top: 8%; left: 8%; }
.deco-b { bottom: 10%; right: 10%; animation-delay: 1s; }
.deco-c { top: 14%; right: 14%; animation-delay: 2s; }

.card-wrap {
  background: white;
  border-radius: var(--radius-xl);
  padding: 32px 26px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 30px 60px -20px rgba(0,0,0,0.4);
  text-align: center;
}

.headline {
  font-size: 1.8rem;
  line-height: 1.15;
}
.headline span { color: var(--pink); }
.lede { color: var(--ink-soft); font-weight: 700; margin: 10px 0 20px; }

.avatar-preview {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: var(--surface-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  font-size: 3rem;
  overflow: hidden;
  border: 4px solid var(--pink);
}
.avatar-preview.big { width: 120px; height: 120px; font-size: 4rem; }
.photo-img { width: 100%; height: 100%; object-fit: cover; }
.hidden-input { display: none; }

.or-text { color: var(--ink-soft); font-weight: 700; margin: 16px 0 10px; font-size: 0.85rem; }
.avatar-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-bottom: 18px;
}
.avatar-choice {
  font-size: 1.6rem;
  padding: 8px 0;
  border-radius: 14px;
  background: var(--surface-soft);
}
.avatar-choice.selected {
  background: var(--gradient-sun);
  transform: scale(1.1);
}

.name-label {
  display: block;
  text-align: left;
  font-weight: 800;
  margin-bottom: 6px;
  font-size: 0.85rem;
  color: var(--ink-soft);
}
.name-input {
  width: 100%;
  padding: 14px 16px;
  border-radius: 14px;
  border: 2px solid var(--surface-soft);
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 20px;
  font-family: var(--font-body);
}
.name-input:focus { border-color: var(--purple-light); outline: none; }

.btn:disabled { opacity: 0.5; }
</style>
