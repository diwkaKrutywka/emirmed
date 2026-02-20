<template>
  <div class="lang-page">
   

    <main class="lang-main">
      <!-- Logo -->
      <div class="lang-brand animate-fade-in">
        <img src="../assets/logo.png" class="lang-logo" alt="EmiрMed" />
      </div>

      <!-- Headline -->
      <div class="lang-headline animate-fade-in" style="animation-delay:0.08s">
        <p class="lang-headline__kz" v-html="$t('welcome_kazakh')" />
        <p class="lang-headline__ru" v-html="$t('welcome_russian')" />
      </div>

      <!-- Subtitle -->
      <p class="lang-subtitle animate-fade-in" style="animation-delay:0.14s">
        Тілді таңдаңыз &nbsp;·&nbsp; Выберите язык
      </p>

      <!-- Cards -->
      <div class="lang-cards animate-fade-in" style="animation-delay:0.2s">
        <button class="lang-card lang-card--kz" @click="selectLanguage('kk')">
        
          <div class="lang-card__body">
            <span class="lang-card__label">{{ $t('language_kazakh') }}</span>
        
          </div>
          <div class="lang-card__arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </button>

        <button class="lang-card lang-card--ru" @click="selectLanguage('ru')">
       
          <div class="lang-card__body">
            <span class="lang-card__label">{{ $t('language_russian') }}</span>
          
          </div>
          <div class="lang-card__arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </div>
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { locale } = useI18n()

const selectLanguage = (lang: string) => {
  localStorage.setItem('currentLang', lang)
  locale.value = lang
  setTimeout(() => router.push('/home'), 250)
}
</script>

<style scoped>
.lang-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: white;
  overflow: hidden;
}

.lang-bg-circles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
.lang-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.08;
}

.lang-main {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px 120px;
}

.lang-brand {
  margin-bottom: 28px;
}
.lang-logo {
  height: 64px;
  object-fit: contain;
}

.lang-headline {
  text-align: center;
  margin-bottom: 10px;
}
.lang-headline__kz {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1f6f5e;
  margin: 0 0 4px;
  line-height: 1.2;
  background: linear-gradient(135deg, #00D68F 0%, #00B4D8 80%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.lang-headline__ru {
  font-size: 1.7rem;
  font-weight: 700;
  color: #4b7a6c;
  margin: 0;
}

.lang-subtitle {
  font-size: 1rem;
  font-weight: 500;
  color: #36373a;
  letter-spacing: 0.3px;
  margin: 0 0 36px;
  text-align: center;
}

.lang-cards {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 400px;
}

.lang-card {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 18px 20px;
  border-radius: 16px;
  background: linear-gradient(105deg, #11AE78 0%, #14865E 100%);
  color: white;
 
  cursor: pointer;
  text-align: left;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}
.lang-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(31, 111, 94, 0.16);
  border-color: #11ae78;
}
.lang-card:active {
  transform: translateY(0);
}

.lang-card__icon {
  font-size: 2.2rem;
  flex-shrink: 0;
  line-height: 1;
}

.lang-card__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;

}
.lang-card__label {
  font-size: 1.5rem;
  font-weight: 600;
  color: #f8f8f8;
}
.lang-card__sub {
  font-size: 0.8rem;
  color: #9ca3af;
  font-weight: 500;
}

.lang-card__arrow {

  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s;
}
.lang-card__arrow svg {
  width: 26px;
  height: 26px;
  color: #ffffff;
}

.lang-card:hover .lang-card__arrow svg {
  color: white;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeInUp 0.4s ease both;
}
</style>
