<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  childName: { type: String, required: true },
  photo: { type: String, default: null },
  achievementTitle: { type: String, required: true },
  completedCount: { type: Number, required: true },
  certificateId: { type: String, required: true },
  date: { type: String, required: true }
})

const canvasEl = ref(null)

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawStar(ctx, cx, cy, r, color) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.fillStyle = color
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2
    const rad = i % 2 === 0 ? r : r * 0.42
    const x = Math.cos(angle) * rad
    const y = Math.sin(angle) * rad
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

async function render() {
  const canvas = canvasEl.value
  const W = 1000, H = 700
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  const grad = ctx.createLinearGradient(0, 0, W, H)
  grad.addColorStop(0, '#F5EEFF')
  grad.addColorStop(1, '#FCE7F3')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)

  const borderGrad = ctx.createLinearGradient(0, 0, W, H)
  borderGrad.addColorStop(0, '#7C3AED')
  borderGrad.addColorStop(1, '#EC4899')
  ctx.strokeStyle = borderGrad
  ctx.lineWidth = 14
  roundRect(ctx, 24, 24, W - 48, H - 48, 28)
  ctx.stroke()
  ctx.strokeStyle = '#FBBF24'
  ctx.lineWidth = 3
  roundRect(ctx, 42, 42, W - 84, H - 84, 22)
  ctx.stroke()

  drawStar(ctx, 90, 90, 18, '#FBBF24')
  drawStar(ctx, W - 90, 90, 18, '#EC4899')
  drawStar(ctx, 90, H - 90, 18, '#3B82F6')
  drawStar(ctx, W - 90, H - 90, 18, '#22C55E')

  // Logo
  ctx.save()
  ctx.translate(W / 2, 100)
  ctx.fillStyle = '#7C3AED'
  ctx.beginPath()
  ctx.arc(0, 0, 34, 0, Math.PI * 2)
  ctx.fill()
  ctx.font = '700 30px "Baloo 2", sans-serif'
  ctx.fillStyle = 'white'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('🎨', 0, 2)
  ctx.restore()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#79738F'
  ctx.font = '700 18px Nunito, sans-serif'
  ctx.fillText('KIDSDRAW – LEARN, DRAW & PLAY', W / 2, 155)

  ctx.fillStyle = '#2B2545'
  ctx.font = '800 30px "Baloo 2", sans-serif'
  ctx.fillText('CERTIFICATE OF ACHIEVEMENT', W / 2, 200)

  ctx.font = '700 17px Nunito, sans-serif'
  ctx.fillStyle = '#79738F'
  ctx.fillText('This certificate is proudly presented to', W / 2, 240)

  // Photo / avatar circle
  const cy = 300
  if (props.photo) {
    await new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        ctx.save()
        ctx.beginPath()
        ctx.arc(W / 2, cy, 46, 0, Math.PI * 2)
        ctx.closePath()
        ctx.clip()
        ctx.drawImage(img, W / 2 - 46, cy - 46, 92, 92)
        ctx.restore()
        ctx.strokeStyle = '#EC4899'
        ctx.lineWidth = 5
        ctx.beginPath()
        ctx.arc(W / 2, cy, 46, 0, Math.PI * 2)
        ctx.stroke()
        resolve()
      }
      img.src = props.photo
    })
  }

  ctx.fillStyle = '#EC4899'
  ctx.font = '800 46px "Baloo 2", sans-serif'
  ctx.fillText(props.childName, W / 2, props.photo ? 400 : 300)

  ctx.fillStyle = '#2B2545'
  ctx.font = '700 18px Nunito, sans-serif'
  const wrapY = props.photo ? 445 : 345
  ctx.fillText(`For successfully completing ${props.completedCount} amazing drawings`, W / 2, wrapY)
  ctx.fillText('and showing wonderful creativity!', W / 2, wrapY + 26)

  ctx.font = '800 22px "Baloo 2", sans-serif'
  ctx.fillStyle = '#7C3AED'
  ctx.fillText(props.achievementTitle, W / 2, wrapY + 66)

  ctx.font = '700 15px Nunito, sans-serif'
  ctx.fillStyle = '#79738F'
  ctx.textAlign = 'left'
  ctx.fillText(`Date: ${props.date}`, 90, H - 70)
  ctx.textAlign = 'right'
  ctx.fillText(`Certificate ID: ${props.certificateId}`, W - 90, H - 70)

  ctx.textAlign = 'center'
  ctx.font = '32px sans-serif'
  ctx.fillText('🏆 🎨 ⭐', W / 2, H - 100)
}

function download() {
  const link = document.createElement('a')
  link.download = `KidsDraw-Certificate-${props.certificateId}.png`
  link.href = canvasEl.value.toDataURL('image/png')
  link.click()
}

async function share() {
  const canvas = canvasEl.value
  canvas.toBlob(async (blob) => {
    if (navigator.share && navigator.canShare?.({ files: [new File([blob], 'certificate.png', { type: 'image/png' })] })) {
      try {
        await navigator.share({
          files: [new File([blob], 'certificate.png', { type: 'image/png' })],
          title: 'My KidsDraw Certificate',
          text: 'Look what I achieved on KidsDraw!'
        })
      } catch (e) { /* user cancelled */ }
    } else {
      download()
    }
  }, 'image/png')
}

defineExpose({ download, share })

onMounted(render)
watch(() => [props.childName, props.photo, props.completedCount, props.achievementTitle], render)
</script>

<template>
  <div class="certificate-wrap">
    <canvas ref="canvasEl" class="cert-canvas"></canvas>
    <div class="cert-actions">
      <button class="btn btn-primary" @click="download">⬇️ Download</button>
      <button class="btn btn-secondary" @click="share">📤 Share</button>
    </div>
  </div>
</template>

<style scoped>
.certificate-wrap { display: flex; flex-direction: column; gap: 16px; align-items: center; }
.cert-canvas {
  width: 100%;
  max-width: 640px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-pop);
}
.cert-actions { display: flex; gap: 10px; }
</style>
