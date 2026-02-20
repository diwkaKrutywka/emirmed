<template>
  <div class="dept-page">
    <main class="dept-main">
      <div class="dept-header animate-fade-in">
        <h1 class="dept-title">Здравствуйте, Диана Омарбаева!</h1>
         <h4 class="dept-title">Выберите специализацию</h4>
      </div>

      <div class="dept-list">
        <button
          v-for="(dept, idx) in departmentList"
          :key="dept.id"
          class="dept-card hover:scale-105 shadow-lg hover:shadow-xl"
          :style="{ animationDelay: `${0.08 + idx * 0.07}s` }"
          @click="goToDepartment(dept.id)"
        >
          <span class="dept-card__name">{{ $t(dept.nameKey) }}</span>
          <div class="dept-card__arrow">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" width="18" height="18">
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </div>
        </button>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { departments } from '../data/doctors'

const router = useRouter()

const departmentList = departments

function goToDepartment(id: string) {
  router.push(`/departments/${id}`)
}
</script>

<style scoped>
.dept-page {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: transparent;
}

.dept-main {
  flex: 1;
  padding: 0 20px;
  padding-top: 90px;
  padding-bottom: 80px;
  overflow-y: auto;
}

.dept-header {
  max-width: 600px;
  margin:  30px auto;
  opacity: 0;
}

.dept-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #4d4d4d;
  text-align: center;
}

.dept-list {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dept-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  background: linear-gradient(135deg, #4dbb8a 0%, #3a9d7c 100%);
  border: none;
  border-radius: 16px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(58, 157, 124, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: left;
  opacity: 0;
  animation: card-enter 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.dept-card:hover {
  box-shadow: 0 6px 20px rgba(58, 157, 124, 0.4);
  transform: translateY(-2px);
}

.dept-card:active {
  transform: scale(0.98);
}

.dept-card__name {
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
}

.dept-card__arrow {
  color: rgba(255, 255, 255, 0.7);
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.dept-card:hover .dept-card__arrow {
  color: #ffffff;
  transform: translateX(3px);
}

@media (min-width: 2560px) {
  .dept-title { font-size: 2.2rem; }
  .dept-card { padding: 24px 32px; border-radius: 20px; }
  .dept-card__name { font-size: 1.35rem; }
}

@media (min-width: 3840px) {
  .dept-title { font-size: 2.8rem; }
  .dept-card { padding: 32px 40px; border-radius: 24px; }
  .dept-card__name { font-size: 1.65rem; }
}
</style>
