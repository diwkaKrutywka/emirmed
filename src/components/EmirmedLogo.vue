<template>
  <div class="emirmed-logo">
    <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="heart-left" x1="8" y1="10" x2="50" y2="88" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FF6B8A"/>
          <stop offset="1" stop-color="#FF4D6D"/>
        </linearGradient>
        <linearGradient id="heart-right" x1="50" y1="10" x2="92" y2="88" gradientUnits="userSpaceOnUse">
          <stop stop-color="#00D68F"/>
          <stop offset="1" stop-color="#00C9A7"/>
        </linearGradient>
      </defs>
      <path d="M50 88C50 88 8 62 8 32C8 20 17 10 29 10C38 10 45 15 50 24" fill="url(#heart-left)"/>
      <path d="M50 88C50 88 92 62 92 32C92 20 83 10 71 10C62 10 55 15 50 24" fill="url(#heart-right)"/>
      <rect x="42" y="30" width="16" height="36" rx="3" fill="white"/>
      <rect x="32" y="40" width="36" height="16" rx="3" fill="white"/>
      <rect x="44" y="32" width="12" height="32" rx="2" fill="white" opacity="0.4"/>
      <rect x="34" y="42" width="32" height="12" rx="2" fill="white" opacity="0.4"/>
    </svg>
    <span v-if="showText" class="emirmed-logo__text">
      <span class="emirmed-logo__emir">EMIR</span><span class="emirmed-logo__med">MED</span>
    </span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  size?: string
  showText?: boolean
}>(), {
  size: '40',
  showText: true,
})
</script>

<style scoped>
.emirmed-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.emirmed-logo svg {
  filter: drop-shadow(0 0 8px rgba(0, 214, 143, 0.15));
}

.emirmed-logo__text {
  font-weight: 900;
  letter-spacing: 0.05em;
  line-height: 1;
  font-size: 0.95rem;
}

.emirmed-logo__emir {
  color: #FF6B8A;
}

.emirmed-logo__med {
  color: #00D68F;
}
</style>
