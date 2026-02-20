<template>
  <div class="start-page">
    <!-- Decorative floating orbs -->
    <div class="start-orbs">
      <div class="start-orb start-orb--1"></div>
      <div class="start-orb start-orb--2"></div>
      <div class="start-orb start-orb--3"></div>
    </div>

    <div class="start-body">
      <!-- Top section: titles -->
      <div class="start-top animate-fade-in">
        <h1 class="start-title-kz">ӨЗІНЕ-ӨЗІ ҚЫЗМЕТ<br>КӨРСЕТУ ТЕРМИНАЛЫ</h1>
        <div class="start-sep"></div>
        <h1 class="start-title-ru">ТЕРМИНАЛ САМООБСЛУЖИВАНИЯ</h1>
      </div>

      <!-- Bottom: CTA button -->
      <div class="start-cta animate-fade-in" style="animation-delay: 0.15s">
        <button class="start-btn" @click="startGo">
          <span>Бастау | Начать</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="20" height="20">
            <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useVideoAvatar } from '../composables/useVideoAvatar'
import idleVideo from '../assets/videos/idle-2.mp4'

const router = useRouter()
const { setPosition, setSrc } = useVideoAvatar()

onMounted(() => {
  setPosition('center-lg')
  setSrc(idleVideo)
})

function startGo() {
  router.push({ name: 'LanguageView' })
}
</script>

<style scoped>
.start-page {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: transparent;
}

/* Floating decorative orbs */
.start-orbs {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.start-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
}

.start-orb--1 {
  width: 340px;
  height: 340px;
  background: rgba(0, 214, 143, 0.12);
  top: 10%;
  right: -80px;
  animation: gentle-float 12s ease-in-out infinite;
}

.start-orb--2 {
  width: 240px;
  height: 240px;
  background: rgba(0, 180, 216, 0.08);
  bottom: 20%;
  left: -60px;
  animation: gentle-float 16s ease-in-out infinite reverse;
}

.start-orb--3 {
  width: 180px;
  height: 180px;
  background: rgba(240, 196, 86, 0.05);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: gentle-float 20s ease-in-out infinite;
}

.start-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 24px;
  position: relative;
  z-index: 2;
}

.start-top {
  text-align: center;
  padding-top: 2rem;
  opacity: 0;
  margin-top: 250px;
}

.start-title-kz {
  font-size: 1.8rem;
  font-weight: 800;
  margin: 0;
  letter-spacing: 0.02em;
  line-height: 1.3;
  background: linear-gradient(135deg, #00D68F 0%, #00B4D8 80%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.start-sep {
  width: 64px;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--accent-emerald), var(--accent-cyan), transparent);
  border-radius: 4px;
  margin: 16px auto;
}

.start-title-ru {
  font-size: 1.5rem;
  font-weight: 800;
  /* color: var(--text-secondary); */
  background: linear-gradient(135deg, #142b23 0%, #00B4D8 80%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  letter-spacing: 0.04em;
}

.start-cta {
  padding-bottom: 90px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  opacity: 0;
  margin-top: 50px;
}

/* Premium glowing CTA button */
.start-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  max-width: 300px;
  padding: 20px 40px;
  background: linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan));
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  overflow: hidden;
  animation: glow-breathe 3s ease-in-out infinite;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Shimmer sweep */
.start-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.20), transparent);
  background-size: 200% 100%;
  animation: shimmer 3.5s ease-in-out infinite;
}

/* Glow backdrop */
.start-btn::after {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: inherit;
  background: linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan));
  z-index: -1;
  filter: blur(18px);
  opacity: 0.35;
  animation: pulse-soft 3s ease-in-out infinite;
}

.start-btn:active {
  transform: scale(0.96);
}

@media (min-width: 2560px) {
  .start-title-kz { font-size: 3rem; }
  .start-title-ru { font-size: 1.4rem; }
  .start-sep { width: 80px; height: 4px; }
  .start-btn { max-width: 440px; padding: 28px 56px; font-size: 1.5rem; }
  .start-orb--1 { width: 500px; height: 500px; }
  .start-orb--2 { width: 360px; height: 360px; }
}

@media (min-width: 3840px) {
  .start-title-kz { font-size: 4rem; }
  .start-title-ru { font-size: 1.8rem; }
  .start-sep { width: 100px; height: 5px; }
  .start-btn { max-width: 560px; padding: 36px 72px; font-size: 1.9rem; }
  .start-orb--1 { width: 700px; height: 700px; }
  .start-orb--2 { width: 500px; height: 500px; }
}
</style>
