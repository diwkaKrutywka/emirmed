import { ref, computed, readonly } from 'vue'

export type VideoPosition = 'center-lg' | 'center-md' | 'top-right-sm'

const currentPosition = ref<VideoPosition>('center-lg')
const currentSrc = ref('')
const isVisible = ref(true)

export function useVideoAvatar() {
  function setPosition(pos: VideoPosition) {
    currentPosition.value = pos
  }

  function setSrc(src: string) {
    currentSrc.value = src
  }

  function show() {
    isVisible.value = true
  }

  function hide() {
    isVisible.value = false
  }

  const positionStyle = computed(() => {
    switch (currentPosition.value) {
      case 'center-lg':
        return {
          width: '240px',
          height: '240px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -60%)',
          borderWidth: '3px',
        }
      case 'center-md':
        return {
          width: '200px',
          height: '200px',
          top: '42%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          borderWidth: '3px',
        }
      case 'top-right-sm':
        return {
          width: '72px',
          height: '72px',
          top: '10px',
          left: 'calc(100% - 88px)',
          transform: 'translate(0, 0)',
          borderWidth: '2px',
        }
    }
  })

  return {
    currentPosition: readonly(currentPosition),
    currentSrc: readonly(currentSrc),
    isVisible: readonly(isVisible),
    positionStyle,
    setPosition,
    setSrc,
    show,
    hide,
  }
}
