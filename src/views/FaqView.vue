<template>
  <div class="faq-page">
    <div class="faq-body">
      <!-- Level 1: Categories -->
      <template v-if="!selectedCategory">
      <div class="flex justify-center my-6 sm:my-8 lg:my-10 mt-18">
       <img src="../assets/ask.svg" alt="info-service" class="w-25 h-25 sm:w-28 sm:h-28 lg:w-28 lg:h-28 xl:w-32 xl:h-32 mt-18"></img>
      </div>

      <!-- Заголовок -->
      <p class="text-[#11AE78] font-bold text-[1.5rem] sm:text-xl md:text-2xl lg:text-3xl text-center mb-6 sm:mb-8 px-2">
        {{ $t('faq_select_category') }}
      </p>


        <div class="faq-grid animate-fade-in" style="animation-delay: 0.1s">
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="text-start bg-gradient-to-r from-[#11AE78] to-[#14865E] hover:from-[#0E9A6A] hover:to-[#0C593E] text-white font-bold py-3 sm:py-4 details px-4 sm:px-6 rounded-[16px] sm:rounded-[20px] cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-between"
            :class="`faq-cat--${cat.color}`"
            @click="selectedCategory = cat"
          >
            <!-- <div class="faq-cat__icon" :class="`faq-cat__icon--${cat.color}`">
              <component :is="cat.iconComponent" />
            </div> -->
            <div class="faq-cat__content">
              <span class="faq-cat__name">{{ $t(cat.nameKey) }}</span>
             
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="faq-cat__arrow">
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </template>

      <!-- Level 2: Questions -->
      <template v-else-if="!selectedQuestion" class="mt-[60px]">
        <div class="faq-back animate-fade-in flex items-center" @click="selectedCategory = null">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" width="18" height="18">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
      
        <h1 class="faq-title animate-fade-in" style="animation-delay: 0.05s; text-align: left;">{{ $t(selectedCategory.nameKey) }}</h1>

        </div>

        <div class="faq-questions animate-fade-in" style="animation-delay: 0.1s">
          <button
            v-for="(q, idx) in selectedCategory.questions"
            :key="q.id"
            class="faq-q"
            @click="selectedQuestion = q"
          >
            <div class="faq-q__num">{{ idx + 1 }}</div>
            <span class="faq-q__text">{{ $t(q.questionKey) }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="faq-q__arrow">
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </template>

      <!-- Level 3: Answer -->
      <template v-else class="mt-[60px]">
        <button class="faq-back animate-fade-in" @click="selectedQuestion = null">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" width="18" height="18">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          <span>{{ $t('back_button') }}</span>
        </button>

        <div class="faq-answer animate-fade-in mt-20" style="animation-delay: 0.05s">
          <h2 class="faq-answer__question">{{ $t(selectedQuestion.questionKey) }}</h2>
          <div class="faq-answer__card">
            <template v-if="Array.isArray($t(selectedQuestion.answerKey))">
              <ul class="faq-answer__list">
                <li v-for="(item, i) in ($t(selectedQuestion.answerKey))" :key="i">{{ item }}</li>
              </ul>
            </template>
            <template v-else>
              <p class="faq-answer__text">{{ $t(selectedQuestion.answerKey) }}</p>
            </template>
          </div>
        </div>
      </template>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, h } from 'vue'
import { useVideoAvatar } from '../composables/useVideoAvatar'
import homeVideoKz from '../assets/videos/home_kz-5.mp4'

const { setPosition, setSrc } = useVideoAvatar()

onMounted(() => {
  setPosition('top-right-sm')
  setSrc(homeVideoKz)
})

interface FaqQuestion {
  id: string
  questionKey: string
  answerKey: string
}

interface FaqCategory {
  id: string
  nameKey: string
  color: string
  iconComponent: ReturnType<typeof h>
  questions: FaqQuestion[]
}

const selectedCategory = ref<FaqCategory | null>(null)
const selectedQuestion = ref<FaqQuestion | null>(null)

const IconClinic = h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'none', viewBox: '0 0 24 24', 'stroke-width': '1.8', stroke: 'currentColor', width: 24, height: 24 }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3 4.5h.008v.008H18v-.008Zm0 3h.008v.008H18v-.008Zm0 3h.008v.008H18v-.008Z' })
])

const IconDoc = h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'none', viewBox: '0 0 24 24', 'stroke-width': '1.8', stroke: 'currentColor', width: 24, height: 24 }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.5a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75' })
])

const IconMedical = h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'none', viewBox: '0 0 24 24', 'stroke-width': '1.8', stroke: 'currentColor', width: 24, height: 24 }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z' })
])

const categories: FaqCategory[] = [
  {
    id: 'services',
    nameKey: 'faq_cat_services',
    color: 'green',
    iconComponent: IconClinic,
    questions: [
      { id: 'available_services', questionKey: 'faq_questions.available_services', answerKey: 'faq_answers.available_services' },
      { id: 'how_to_attach', questionKey: 'faq_questions.how_to_attach', answerKey: 'faq_answers.how_to_attach' },
    ]
  },
  {
    id: 'appointments',
    nameKey: 'faq_cat_appointments',
    color: 'blue',
    iconComponent: IconDoc,
    questions: [
      { id: 'call_doctor_home', questionKey: 'faq_questions.call_doctor_home', answerKey: 'faq_answers.call_doctor_home' },
      { id: 'get_tests_referral', questionKey: 'faq_questions.get_tests_referral', answerKey: 'faq_answers.get_tests_referral' },
    ]
  },
  {
    id: 'health',
    nameKey: 'faq_cat_health',
    color: 'violet',
    iconComponent: IconMedical,
    questions: [
      { id: 'screening_research', questionKey: 'faq_questions.screening_research', answerKey: 'faq_answers.screening_research' },
    ]
  },
]
</script>

<style scoped>
.faq-page {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: transparent;
}

.faq-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 20px;
  padding-bottom: 80px;
  overflow-y: auto;
}

.faq-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  opacity: 0;
}

.faq-header__icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0,214,143,0.15), rgba(0,180,216,0.10));
  color: var(--accent-emerald);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  box-shadow: 0 0 20px rgba(0,214,143,0.12);
}

.faq-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
   margin-left: 15px;
  display: flex;
  
  text-align: center;
}

.faq-subtitle {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin: 6px 0 20px;
  text-align: center;
}

/* Back button */
.faq-back {

  align-items: center;display: flex;
  gap: 6px;
  padding: 10px 0;
  margin-top: 116px;
  background: none;
  border: none;
  color: var(--accent-emerald);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  opacity: 0;
  transition: all 0.2s ease;
}

.faq-back:active {
  opacity: 0.7;
}

/* Category cards */
.faq-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  opacity: 0;
}

/* .faq-cat {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: var(--radius-xl);
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.04);
  transition: all 0.25s ease;
  text-align: left;
  position: relative;
  overflow: hidden;
} */

/* Color-coded top accent */
.faq-cat::before {
  content: '';
  position: absolute;
  top: 0;
  left: 15%;
  right: 15%;
  height: 2px;
  border-radius: 0 0 4px 4px;
}

.faq-cat--green::before { background: linear-gradient(90deg, var(--accent-emerald), var(--accent-teal)); }
.faq-cat--blue::before { background: linear-gradient(90deg, var(--accent-cyan), #0094C6); }
.faq-cat--violet::before { background: linear-gradient(90deg, #8b5cf6, #a855f7); }

.faq-cat:active {
  transform: scale(0.98);
  border-color: rgba(255,255,255,0.15);
}

.faq-cat:hover {
  background: linear-gradient(145deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03));
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06);
  transform: translateY(-2px);
}

.faq-cat__icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #fff;
}

.faq-cat__icon--green {
  background: linear-gradient(135deg, rgba(0,214,143,0.20), rgba(0,214,143,0.10));
  color: var(--accent-emerald);
  box-shadow: 0 0 12px rgba(0,214,143,0.15);
}

.faq-cat__icon--blue {
  background: linear-gradient(135deg, rgba(0,180,216,0.20), rgba(0,180,216,0.10));
  color: var(--accent-cyan);
  box-shadow: 0 0 12px rgba(0,180,216,0.15);
}

.faq-cat__icon--violet {
  background: linear-gradient(135deg, rgba(139,92,246,0.20), rgba(139,92,246,0.10));
  color: #a78bfa;
  box-shadow: 0 0 12px rgba(139,92,246,0.15);
}

.faq-cat__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.faq-cat__name {
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
}

.faq-cat__count {
  font-size: 0.7rem;
  font-weight: 500;
  color: white;
}

.faq-cat__arrow {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.faq-cat:hover .faq-cat__arrow {
  color: var(--text-secondary);
  transform: translateX(2px);
}

/* Question list */
.faq-questions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 76px;
  opacity: 0;
}

.faq-q {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: var(--radius-lg);
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0,0,0,0.2);
  transition: all 0.2s ease;
  text-align: left;
}

.faq-q:active {
  transform: scale(0.98);
}

.faq-q:hover {
  background: linear-gradient(145deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03));
  border-color: rgba(255,255,255,0.10);
}

.faq-q__num {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, rgba(0,214,143,0.15), rgba(0,180,216,0.10));
  color: var(--accent-emerald);
  font-size: 0.72rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.faq-q__text {
  flex: 1;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.35;
}

.faq-q__arrow {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
  flex-shrink: 0;
}

/* Answer */
.faq-answer {
  margin-top: 82px;
  opacity: 0;
}

.faq-answer__question {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 14px;
  line-height: 1.35;
}

.faq-answer__card {
  background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: var(--radius-xl);
  padding: 22px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.04);
  position: relative;
  overflow: hidden;
}

/* Gradient top accent on answer card */
.faq-answer__card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-emerald), var(--accent-cyan));
  border-radius: 0 0 4px 4px;
}

.faq-answer__text {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
}

.faq-answer__list {
  margin: 0;
  padding: 0 0 0 18px;
  list-style: none;
}

.faq-answer__list li {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin-bottom: 8px;
  position: relative;
  padding-left: 12px;
}

.faq-answer__list li::before {
  content: '';
  position: absolute;
  left: -12px;
  top: 8px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-emerald), var(--accent-cyan));
}

.faq-answer__list li:last-child {
  margin-bottom: 0;
}

@media (min-width: 2560px) {
  .faq-header__icon { width: 64px; height: 64px; }
  .faq-title { font-size: 1.75rem; }
  .faq-subtitle { font-size: 1.05rem; }
  .faq-cat { padding: 24px 28px; }
  .faq-cat__icon { width: 58px; height: 58px; }
  .faq-cat__name { font-size: 1.25rem; }
  .faq-q { padding: 22px; }
  .faq-q__num { width: 36px; height: 36px; font-size: 0.9rem; }
  .faq-q__text { font-size: 1.15rem; }
  .faq-answer__question { font-size: 1.45rem; }
  .faq-answer__text, .faq-answer__list li { font-size: 1.1rem; }
}

@media (min-width: 3840px) {
  .faq-header__icon { width: 80px; height: 80px; }
  .faq-title { font-size: 2.2rem; }
  .faq-subtitle { font-size: 1.3rem; }
  .faq-cat { padding: 30px 36px; }
  .faq-cat__icon { width: 72px; height: 72px; }
  .faq-cat__name { font-size: 1.55rem; }
  .faq-q { padding: 28px; }
  .faq-q__num { width: 44px; height: 44px; font-size: 1.1rem; }
  .faq-q__text { font-size: 1.45rem; }
  .faq-answer__question { font-size: 1.8rem; }
  .faq-answer__text, .faq-answer__list li { font-size: 1.35rem; }
}
</style>
