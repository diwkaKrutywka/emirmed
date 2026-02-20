<template>
  <div class="auth-page">
    <main class="auth-main">
      <div class="auth-container animate-fade-in">
        <h1 class="auth-title">{{ $t('auth_title') }}</h1>
        <p class="auth-desc" v-html="$t('auth_description')"></p>

        <!-- IIN Input -->
        <div class="auth-input-wrap">
          <input
            v-model="iin"
            type="text"
            class="auth-input"
            :class="{ 'auth-input--error': iinError }"
            readonly
            placeholder="____________"
          />
          <div v-if="iinError" class="auth-error">{{ iinError }}</div>
        </div>

        <!-- Numpad -->
        <div class="numpad">
          <button
            v-for="n in numbers"
            :key="n"
            class="numpad__key"
            @click="addDigit(n)"
          >
            {{ n }}
          </button>

          <button class="numpad__key numpad__key--action" @click="backspace">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="22" height="22">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9.75 14.25 12m0 0 2.25 2.25M14.25 12l2.25-2.25M14.25 12 12 14.25m-2.58 4.92-6.374-6.375a1.125 1.125 0 0 1 0-1.59L9.42 4.83c.21-.211.497-.33.795-.33H19.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.284c-.298 0-.585-.119-.795-.33Z" />
            </svg>
          </button>

          <button class="numpad__key" @click="addDigit('0')">0</button>

          <button class="numpad__key numpad__key--confirm" @click="authorize">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="22" height="22">
              <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
          </button>
        </div>

        <!-- Authorize Button -->
        <button class="auth-btn" @click="authorize">
          {{ $t('authorize_button') }}
        </button>

        <p class="auth-privacy" v-html="$t('data_protection')"></p>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../store/index'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t: $t } = useI18n()
const router = useRouter()
const userStore = useUserStore()

const iin = ref('')
const iinError = ref('')
const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

const addDigit = (digit: string) => {
  if (iin.value.length < 12) {
    iin.value += digit
    if (iinError.value) iinError.value = ''
  }
}

const backspace = () => {
  iin.value = iin.value.slice(0, -1)
  if (iinError.value) iinError.value = ''
}

const validateIin = () => {
  if (iin.value.length === 0) {
    iinError.value = $t('auth_error_empty')
    return false
  } else if (iin.value.length < 12) {
    iinError.value = $t('auth_error_short')
    return false
  } else if (iin.value.length > 12) {
    iinError.value = $t('auth_error_long')
    return false
  } else if (!/^\d{12}$/.test(iin.value)) {
    iinError.value = $t('auth_error_invalid')
    return false
  }
  return true
}

const authorize = () => {
  if (validateIin()) {
    userStore.setIin(iin.value)
    router.push('/departments')
  }
}
</script>

<style scoped>
.auth-page {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: transparent;
}

.auth-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 90px 20px 80px;
  overflow-y: auto;
}

.auth-container {
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 0;
}

.auth-title {
  font-size: 1.6rem;
  font-weight: 900;
  background: linear-gradient(135deg, #4ba77c 0%, #17462b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-align: center;
  margin-bottom: 8px;
}

.auth-desc {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-align: center;
  line-height: 1.5;
  margin-bottom: 24px;
}

/* IIN Input */
.auth-input-wrap {
  width: 100%;
  margin-bottom: 20px;
}

.auth-input {
  width: 100%;
  text-align: center;
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  padding: 16px 20px;
  border-radius: var(--radius-xl);
  border: 1px solid rgba(255,255,255,0.08);
  background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: var(--text-primary);
  box-shadow: 0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.04);
  outline: none;
  transition: all 0.3s ease;
}

.auth-input::placeholder {
  color: var(--text-muted);
  letter-spacing: 0.3em;
  font-weight: 400;
}

.auth-input:focus {
  border-color: rgba(0,214,143,0.3);
  box-shadow: 0 4px 20px rgba(0,0,0,0.25), 0 0 20px rgba(0,214,143,0.1), inset 0 1px 0 rgba(255,255,255,0.04);
}

.auth-input--error {
  border-color: rgba(255,107,138,0.5) !important;
  box-shadow: 0 4px 20px rgba(0,0,0,0.25), 0 0 16px rgba(255,107,138,0.12) !important;
}

.auth-error {
  color: var(--accent-rose);
  font-size: 0.78rem;
  font-weight: 500;
  text-align: center;
  margin-top: 10px;
}

/* Numpad */
.numpad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  width: 100%;
  margin-bottom: 20px;
}

.numpad__key {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 0;
  border-radius: var(--radius-lg);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  background: linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.06);
  box-shadow: 0 2px 10px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04);
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  -webkit-tap-highlight-color: transparent;
}

.numpad__key:hover {
  background: linear-gradient(145deg, rgba(255,255,255,0.11), rgba(255,255,255,0.04));
  border-color: rgba(255,255,255,0.1);
  transform: translateY(-1px);
}

.numpad__key:active {
  transform: scale(0.96);
  background: linear-gradient(145deg, rgba(0,214,143,0.12), rgba(0,214,143,0.04));
  border-color: rgba(0,214,143,0.2);
}

.numpad__key--action {
  color: var(--text-secondary);
}

.numpad__key--action:active {
  background: linear-gradient(145deg, rgba(255,107,138,0.12), rgba(255,107,138,0.04));
  border-color: rgba(255,107,138,0.2);
  color: var(--accent-rose);
}

.numpad__key--confirm {
  background: linear-gradient(135deg, rgba(0,214,143,0.18), rgba(0,180,216,0.10));
  border-color: rgba(0,214,143,0.15);
  color: var(--accent-emerald);
}

.numpad__key--confirm:hover {
  background: linear-gradient(135deg, rgba(0,214,143,0.25), rgba(0,180,216,0.14));
  border-color: rgba(0,214,143,0.25);
}

.numpad__key--confirm:active {
  background: linear-gradient(135deg, rgba(0,214,143,0.30), rgba(0,180,216,0.18));
  border-color: rgba(0,214,143,0.35);
}

/* Authorize Button */
.auth-btn {
  width: 100%;
  padding: 18px 32px;
  border-radius: var(--radius-full);
  font-size: 1rem;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #3f9e6a 0%, #1d4e26 50%, #00D68F 100%);
  background-size: 200% 100%;
  border: none;
  cursor: pointer;
  box-shadow: 0 6px 28px rgba(0,214,143,0.30), 0 2px 8px rgba(0,0,0,0.25);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 0.02em;
  text-transform: uppercase;
  -webkit-tap-highlight-color: transparent;
}

.auth-btn:hover {
  background-position: 100% 0;
  box-shadow: 0 8px 36px rgba(0,214,143,0.40), 0 2px 8px rgba(0,0,0,0.3);
  transform: translateY(-2px);
}

.auth-btn:active {
  transform: scale(0.98);
}

/* Privacy */
.auth-privacy {
  font-size: 0.68rem;
  color: var(--text-muted);
  text-align: center;
  line-height: 1.5;
  margin-top: 16px;
}

/* Responsive */
@media (min-width: 2560px) {
  .auth-title { font-size: 2.2rem; }
  .auth-desc { font-size: 1.15rem; }
  .auth-input { font-size: 2rem; padding: 22px 28px; }
  .numpad__key { padding: 22px 0; font-size: 1.5rem; }
  .auth-btn { padding: 24px 40px; font-size: 1.3rem; }
  .auth-privacy { font-size: 0.85rem; }
}

@media (min-width: 3840px) {
  .auth-container { max-width: 560px; }
  .auth-title { font-size: 2.8rem; }
  .auth-desc { font-size: 1.4rem; }
  .auth-input { font-size: 2.4rem; padding: 28px 36px; }
  .numpad__key { padding: 28px 0; font-size: 1.8rem; }
  .auth-btn { padding: 30px 48px; font-size: 1.55rem; }
  .auth-privacy { font-size: 1rem; }
}
</style>
