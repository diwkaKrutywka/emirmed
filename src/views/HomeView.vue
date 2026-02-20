<template>
  <div class="home-page">
    <main class="home-main">
      <!-- Title -->
      <div class="home-header animate-fade-in">
        <h1 class="home-title">{{ $t("home_title") }}</h1>
      </div>

      <!-- Service cards -->
      <div class="home-cards">
        <!-- Appointment -->
        <button class="svc-card bg-gradient-to-r from-[#14865E] to-[#11AE78] hover:from-[#117A52] hover:to-[#0E9A6A] text-white" @click="goToAppointment">
      <img src="../assets/appointment.svg" alt="arrow" width="28" height="28">
          <div class="svc-card__text">
            <h2 class="svc-card__title">Запись на приём</h2>
            <p class="svc-card__desc">Выберите дату и удобное время посещения</p>
          </div>
        
        </button>

        <!-- FAQ -->
        <button class="svc-card bg-gradient-to-r from-[#14865E] to-[#11AE78] hover:from-[#117A52] hover:to-[#0E9A6A] text-white" @click="goToFaq">
           <div class="svc-card__arrow">
           <img src="../assets/faq.svg" alt="arrow" width="28" height="28">
          </div>
          <div class="svc-card__text">
            <h2 class="svc-card__title">Частые вопросы</h2>
            <p class="svc-card__desc">Ответы на популярные вопросы</p>
          </div>
        
        </button>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goToAppointment = () => router.push('/auth')
const goToFaq = () => router.push('/faq')
</script>

<style scoped>
.home-page {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: transparent;
}

.home-main {
  flex: 1;
  padding: 0 24px;
  padding-top: 72px;
  padding-bottom: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.home-header {
  max-width: 600px;
  margin: 0 auto 32px;
  opacity: 0;
}

.home-title {
  font-size: 1.8rem;
  font-weight: 900;
  background: linear-gradient(135deg, #00D68F 0%, #00B4D8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-align: left;
}

/* Service cards */
.home-cards {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.svc-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 26px;
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: var(--radius-2xl);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  text-align: left;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);

  opacity: 0;
  animation: card-enter 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.svc-card:nth-child(1) { animation-delay: 0.1s; }
.svc-card:nth-child(2) { animation-delay: 0.25s; }

/* Shine sweep */
.svc-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -75%;
  width: 50%;
  height: 100%;
  background: linear-gradient(120deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 100%);
  transform: skewX(-20deg);
  transition: all 0.8s ease;
}

.svc-card:hover::before {
  left: 130%;
}

.svc-card:hover {
  transform: translateY(-4px);
  border-color: rgba(0,214,143,0.20);
  box-shadow:
    0 12px 48px rgba(0,0,0,0.4),
    0 0 30px rgba(0,214,143,0.08),
    inset 0 1px 0 rgba(255,255,255,0.08);
}

.svc-card:active {
  transform: scale(0.98);
}

/* Icon container */
.svc-card__icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #fff;
  transition: all 0.3s ease;
}

.svc-card__icon--emerald {
  background: linear-gradient(135deg, #00D68F, #00C9A7);
  box-shadow: 0 0 16px rgba(0,214,143,0.25);
}

.svc-card__icon--cyan {
  background: linear-gradient(135deg, #00B4D8, #0094C6);
  box-shadow: 0 0 16px rgba(0,180,216,0.25);
}

.svc-card:hover .svc-card__icon {
  transform: scale(1.08);
}

/* Text */
.svc-card__text {
  flex: 1;
  color: #fff;
}

.svc-card__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

.svc-card__desc {
  font-size: 0.82rem;
  color: white;
  margin: 4px 0 0;
}

/* Arrow */
.svc-card__arrow {
  color: var(--text-muted);
  transition: all 0.3s ease;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.04);
}

.svc-card:hover .svc-card__arrow {
  color: var(--accent-emerald);
  transform: translateX(4px);
  background: rgba(0,214,143,0.08);
}

@media (min-width: 2560px) {
  .home-title { font-size: 2.4rem; }
  .svc-card { padding: 34px; gap: 24px; }
  .svc-card__icon { width: 68px; height: 68px; border-radius: 20px; }
  .svc-card__title { font-size: 1.4rem; }
  .svc-card__desc { font-size: 1.05rem; }
  .svc-card__arrow { width: 48px; height: 48px; }
}

@media (min-width: 3840px) {
  .home-title { font-size: 3rem; }
  .svc-card { padding: 44px; gap: 32px; }
  .svc-card__icon { width: 84px; height: 84px; border-radius: 24px; }
  .svc-card__title { font-size: 1.8rem; }
  .svc-card__desc { font-size: 1.3rem; }
  .svc-card__arrow { width: 60px; height: 60px; }
}
</style>
