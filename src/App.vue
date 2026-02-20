<script setup lang="ts">
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useVideoAvatar } from './composables/useVideoAvatar'
import idleVideo from './assets/videos/idle-2.mp4'
const { currentSrc } = useVideoAvatar()
import TopNav from './components/TopNav.vue'
import FooterNav from './components/FooterNav.vue'
const videoPlayer = ref<HTMLVideoElement | null>(null)

const { setSrc } = useVideoAvatar()
setSrc(idleVideo)

const route = useRoute()
const footerConfig = computed(() => (route.meta?.footer as Record<string, boolean>) ?? { showBackButton: true, showLanguageButton: true })

onMounted(() => {
  nextTick(() => {
    if (videoPlayer.value) {
      videoPlayer.value.muted = true
      videoPlayer.value.loop = true
      videoPlayer.value.play().catch(() => {
        setTimeout(() => {
          videoPlayer.value?.play().catch(() => {})
        }, 500)
      })
    }
  })
})

watch(currentSrc, (newSrc) => {
  if (videoPlayer.value && newSrc) {
    videoPlayer.value.src = newSrc
    videoPlayer.value.play().catch(() => {})
  }
})
</script>

<template>
  <div class="app-shell">
    <!-- Animated gradient mesh background -->
    <div class="app-mesh"></div>
    <TopNav />
    <router-view v-slot="{ Component }">
      <transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    <footer-nav v-bind="footerConfig" />
  </div>
</template>

<style scoped>
.app-shell {
  position: relative;
  min-height: 100vh;
  width: 100%;
  background: var(--bg-primary);
  overflow: hidden;
}

/* Animated gradient mesh — the luxury background */
.app-mesh {
  position: fixed;
  inset: -10%;
  z-index: 0;
  background:white;
  animation: mesh-drift 20s ease-in-out infinite alternate;
  pointer-events: none;
}

/* Page transitions */
.page-fade-enter-active {
  transition: opacity 0.4s ease 0.1s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
}
.page-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.99);
}
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.99);
}
</style>
