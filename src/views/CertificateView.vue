<script setup>
import { computed } from 'vue'
import { useProfileStore } from '../stores/profile'
import { MILESTONES } from '../data/milestones'
import AppHeader from '../components/AppHeader.vue'
import CertificateGenerator from '../components/CertificateGenerator.vue'

const props = defineProps({ id: { type: String, default: null } })
const profile = useProfileStore()

const milestone = computed(() => {
  return MILESTONES.find((m) => m.id === props.id) ||
    [...MILESTONES].reverse().find((m) => profile.unlockedCertificates.includes(m.id)) ||
    MILESTONES[0]
})

const certificateId = computed(() => `KD-${milestone.value.id.toUpperCase()}-${profile.name.slice(0, 3).toUpperCase() || 'ART'}-${profile.completedCount}`)
const dateStr = computed(() => new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }))
</script>

<template>
  <div class="screen">
    <AppHeader title="📜 Certificate" show-back gradient />
    <div class="container">
      <CertificateGenerator
        :child-name="profile.name"
        :photo="profile.photo"
        :achievement-title="milestone.title"
        :completed-count="profile.completedCount"
        :certificate-id="certificateId"
        :date="dateStr"
      />
    </div>
  </div>
</template>
