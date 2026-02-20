<template>
  <header class="header" :class="{ 'header--with-video': showVideo }">
    <div class="header__inner">
      <!-- Left: date and time -->
      <div class="header__left">
        <div class="header__time">{{ currentTime }}</div>
        <div class="header__date">{{ currentDate }}</div>
      </div>

      <!-- Center: logo -->
      <!-- <div class="header__center">
        <span class="header__logo-text">EMIRMED</span>
      </div> -->

      <!-- Right: video avatar (small, on inner pages) -->
      <img src="../assets/logo.png" class="w-[80px]">
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useDateTime } from '../composables/useDataTime'

interface Props {
  showVideo?: boolean
  videoSrc?: string
}

const props = withDefaults(defineProps<Props>(), {
  showVideo: false,
  videoSrc: '',
})

const { currentDate, currentTime } = useDateTime()
const videoPlayer = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  if (props.showVideo && props.videoSrc) {
    nextTick(() => {
      if (videoPlayer.value) {
        videoPlayer.value.muted = true
        videoPlayer.value.loop = true
        videoPlayer.value.play().catch(() => {})
      }
    })
  }
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: 72px;
  background:#E8F4F2;
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 1px 24px rgba(0, 0, 0, 0.3);
}

.header--with-video {
  height: 88px;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 24px;
  max-width: 100%;
}

.header__left {
  display: flex;
  flex-direction: column;
  min-width: 90px;
}

.header__time {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--accent-emerald);
  line-height: 1.2;
  letter-spacing: 0.5px;
}

.header__date {
  font-size: 1rem;
  font-weight: 800;
  color:#14865E;
  opacity: 0.8;
}

.header__center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.header__logo-text {
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 3px;
  background: linear-gradient(135deg, var(--accent-rose) 0%, var(--accent-emerald) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header__right {
  display: flex;
  align-items: center;
  min-width: 90px;
  justify-content: flex-end;
}

/* 4K */
@media (min-width: 2560px) {
  .header { height: 100px; }
  .header--with-video { height: 120px; }
  .header__time { font-size: 2rem; }
  .header__date { font-size: 1.1rem; }
  .header__logo-text { font-size: 1.6rem; letter-spacing: 4px; }
  .header__inner { padding: 0 40px; }
}

@media (min-width: 3840px) {
  .header { height: 130px; }
  .header--with-video { height: 160px; }
  .header__time { font-size: 2.6rem; }
  .header__date { font-size: 1.4rem; }
  .header__logo-text { font-size: 2rem; letter-spacing: 5px; }
  .header__inner { padding: 0 60px; }
}
</style>
