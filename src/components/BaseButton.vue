<!-- components/BaseButton.vue -->
<template>
  <button
    class="w-full h-16 rounded-2xl text-lg font-semibold transition 
           shadow-md active:scale-95"
    :class="variantClass"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary'
  }
})

const variantClass = {
  primary: 'bg-blue-600 text-white',
  secondary: 'bg-white border border-blue-600 text-blue-600',
  success: 'bg-green-500 text-white'
}
</script>
