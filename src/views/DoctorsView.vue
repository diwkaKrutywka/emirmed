<template>
  <div class="page">
    <main class="page__main">
      <h1 class="page__title">
        {{ department?.nameKey ? $t(department.nameKey) : '' }}
      </h1>

      <!-- ── Выбор врача (shadcn Select) ── -->
      <div class="section">
        <AppSelect
          v-model="selectedDoctorId"
          :options="doctorOptions"
          placeholder="Выбрать врача..."
        >
          <template #option="{ option }">
            <div class="doc-option">
              <div class="doc-option__avatar">{{ getInitials(option.label) }}</div>
              <div class="doc-option__info">
                <span class="doc-option__name">{{ option.label }}</span>
                <span class="doc-option__meta">{{ option.sublabel }}</span>
              </div>
              <div v-if="option.rating != null" class="doc-option__rating">
                <span class="star">★</span> {{ option.rating }}
              </div>
            </div>
          </template>
        </AppSelect>
      </div>

      <!-- ── Контент ── -->
      <div class="content">

          <!-- Карточка доктора -->
          <!-- <div class="doctor-card">
            <div class="doctor-card__avatar">{{ getInitials(selectedDoctor.name) }}</div>
            <div class="doctor-card__body">
              <div class="doctor-card__name">{{ selectedDoctor.name }}</div>
              <div class="doctor-card__spec">{{ selectedDoctor.specialty }}</div>
              <div class="doctor-card__meta">
                <span>{{ selectedDoctor.cabinet }}</span>
                <span class="dot">·</span>
                <span>Опыт {{ selectedDoctor.experience }} лет</span>
                <span class="dot">·</span>
                <span class="rating"><span class="star">★</span> {{ selectedDoctor.rating }}</span>
              </div>
            </div>
          </div> -->

          <!-- ── Календарь ── -->
          <div class="calendar-block">
            <div class="calendar-nav">
              <button class="cal-arrow" @click="changeMonth(-1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <span class="cal-month-title">{{ currentMonthTitle }}</span>
              <button class="cal-arrow cal-arrow--next" @click="changeMonth(1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>

            <!-- Дни недели -->
            <div class="cal-weekdays">
              <div v-for="wd in weekDays" :key="wd" class="cal-wd" :class="{ 'cal-wd--weekend': wd === 'Сб' || wd === 'Вс' }">{{ wd }}</div>
            </div>

            <!-- Сетка -->
            <div class="cal-grid">
              <div
                v-for="(cell, i) in calendarCells"
                :key="i"
                class="cal-day"
                :class="{
                  'cal-day--other': !cell.isCurrentMonth,
                  'cal-day--disabled': cell.isDisabled,
                  'cal-day--today': cell.isToday,
                  'cal-day--has-slots': cell.hasSlots,
                  'cal-day--selected': cell.isSelected,
                }"
                @click="!cell.isDisabled && cell.isCurrentMonth && onSelectDate(cell.date)"
              >
                {{ cell.day }}
                <span v-if="cell.hasSlots && !cell.isSelected && cell.isCurrentMonth" class="cal-dot" />
              </div>
            </div>
          </div>

          <!-- ── Тайм-слоты ── -->
          <transition name="fade-up">
            <div v-if="selectedDate" class="slots-block">
              <div v-if="currentSlots.length > 0">
                <div class="slots-label">Выберите время:</div>
                <div class="slots-grid">
                  <button
                    v-for="slot in currentSlots"
                    :key="slot.time"
                    class="slot-btn"
                    :class="{
                      'slot-btn--selected': selectedTime === slot.time,
                      'slot-btn--unavailable': !slot.is_available,
                    }"
                    :disabled="!slot.is_available"
                    @click="selectedTime = slot.time"
                  >
                    {{ slot.time }}
                  </button>
                </div>
              </div>
              <div v-else class="slots-empty">
                На этот день нет свободных слотов
              </div>
            </div>
          </transition>

          <!-- ── Кнопка записи ── -->
          <div class="book-block">
            <div v-if="selectedDate && selectedTime" class="book-summary">
              {{ formatDate(selectedDate) }} в {{ selectedTime }}
            </div>
            <button
              class="book-btn"
              :class="{ 'book-btn--ready': selectedDate && selectedTime }"
              :disabled="!selectedDate || !selectedTime"
              @click="openPayment"
            >
              {{ $t('book') }}
            </button>
          </div>

        </div>
    </main>


    <!-- SchedulePage в режиме только оплаты -->
    <SchedulePage
      :visible="paymentVisible"
      :doctor="scheduleDoctorData"
      :preDate="preDate"
      :preTime="preTime"
      @update:visible="paymentVisible = $event"
      @booked="onBooked"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import dayjs, { type Dayjs } from 'dayjs'
import AppSelect from '../components/ui/Select.vue'
import SchedulePage from './SchedulePage.vue'
import { getDepartmentById, getDoctorsByDepartment, type Doctor } from '../data/doctors'

// ── Route ──
const route = useRoute()
const departmentId = computed(() => {
  const id = route.params.id
  return typeof id === 'string' ? id : null
})
const department = computed(() => {
  if (!departmentId.value) return null
  try { return getDepartmentById(departmentId.value) } catch { return null }
})
const doctorList = computed(() => {
  if (!departmentId.value) return []
  try { return getDoctorsByDepartment(departmentId.value) || [] } catch { return [] }
})

// ── Select options ──
const doctorOptions = computed(() => [
  { value: 'all', label: 'Выберите врача', sublabel: 'Показать доступные слоты всех врачей', rating: null },
  ...doctorList.value.map(doc => ({
    value: doc.id,
    label: doc.name,
    sublabel: `${doc.cabinet} · Опыт ${doc.experience} лет`,
    rating: doc.rating,
  }))
])

// ── Выбор врача ──
const selectedDoctorId = ref<string>('all')
const selectedDoctor = computed<Doctor | null>(() => {
  if (!selectedDoctorId.value || selectedDoctorId.value === 'all') return null
  return doctorList.value.find(d => d.id === selectedDoctorId.value) ?? null
})


// ── Календарь ──
const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
const monthNames = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь']

const currentMonth = ref<Dayjs>(dayjs())
const selectedDate = ref<Dayjs | null>(dayjs())
const selectedTime = ref<string | null>(null)
const allSlots = ref(new Map<string, { time: string; is_available: boolean }[]>())

const currentMonthTitle = computed(() => {
  const m = currentMonth.value
  return `${monthNames[m.month()]} ${m.year()}`
})

function buildSlots(doc: Doctor) {
  const today = dayjs().startOf('day')
  const start = currentMonth.value.startOf('month')
  const end = currentMonth.value.endOf('month')
  const from = start.isBefore(today) ? today : start
  const map = new Map<string, { time: string; is_available: boolean }[]>()
  let cur = from
  while (cur.isBefore(end) || cur.isSame(end, 'day')) {
    if (doc.availableDays.includes(cur.day())) {
      map.set(cur.format('YYYY-MM-DD'), doc.timeSlots.map(t => ({ time: t, is_available: true })))
    }
    cur = cur.add(1, 'day')
  }
  allSlots.value = map
}

function buildAllDoctorsSlots() {
  const today = dayjs().startOf('day')
  const start = currentMonth.value.startOf('month')
  const end = currentMonth.value.endOf('month')
  const from = start.isBefore(today) ? today : start
  const map = new Map<string, { time: string; is_available: boolean }[]>()
  let cur = from
  while (cur.isBefore(end) || cur.isSame(end, 'day')) {
    const dayOfWeek = cur.day()
    const availableDocs = doctorList.value.filter(d => d.availableDays.includes(dayOfWeek))
    if (availableDocs.length > 0) {
      const timesSet = new Set<string>()
      availableDocs.forEach(d => d.timeSlots.forEach(t => timesSet.add(t)))
      const slots = Array.from(timesSet).sort().map(t => ({ time: t, is_available: true }))
      map.set(cur.format('YYYY-MM-DD'), slots)
    }
    cur = cur.add(1, 'day')
  }
  allSlots.value = map
}

const calendarCells = computed(() => {
  const month = currentMonth.value
  const firstDay = month.startOf('month')
  const lastDay = month.endOf('month')
  let offset = firstDay.day() - 1
  if (offset < 0) offset = 6

  const today = dayjs().startOf('day')
  const cells: {
    day: number; date: Dayjs; isCurrentMonth: boolean
    isToday: boolean; isSelected: boolean; hasSlots: boolean; isDisabled: boolean
  }[] = []

  // Предыдущий месяц
  const prev = firstDay.subtract(1, 'day')
  for (let i = offset - 1; i >= 0; i--) {
    const d = prev.subtract(i, 'day')
    cells.push({ day: d.date(), date: d, isCurrentMonth: false, isToday: false, isSelected: false, hasSlots: false, isDisabled: true })
  }
  // Текущий месяц
  for (let d = 1; d <= lastDay.date(); d++) {
    const date = month.date(d)
    const key = date.format('YYYY-MM-DD')
    const isDisabled = date.isBefore(today)
    cells.push({
      day: d, date,
      isCurrentMonth: true,
      isToday: date.isSame(today, 'day'),
      isSelected: selectedDate.value ? date.isSame(selectedDate.value, 'day') : false,
      hasSlots: allSlots.value.has(key) && !isDisabled,
      isDisabled,
    })
  }
  // Следующий месяц
  for (let i = 1; cells.length < 42; i++) {
    const d = lastDay.add(i, 'day')
    cells.push({ day: d.date(), date: d, isCurrentMonth: false, isToday: false, isSelected: false, hasSlots: false, isDisabled: true })
  }
  return cells
})

const currentSlots = computed(() => {
  if (!selectedDate.value) return []
  return allSlots.value.get(selectedDate.value.format('YYYY-MM-DD')) ?? []
})

function changeMonth(dir: number) {
  currentMonth.value = currentMonth.value.add(dir, 'month')
  if (selectedDoctor.value) buildSlots(selectedDoctor.value)
  else buildAllDoctorsSlots()
  if (selectedDate.value && !selectedDate.value.isSame(currentMonth.value, 'month')) {
    selectedDate.value = null
    selectedTime.value = null
  }
}

function onSelectDate(date: Dayjs) {
  if (date.isBefore(dayjs().startOf('day'))) return
  selectedDate.value = date
  selectedTime.value = null
}

// Пересчитываем слоты при смене врача/фильтра
watch(selectedDoctor, (doc) => {
  selectedDate.value = dayjs()
  selectedTime.value = null
  currentMonth.value = dayjs()
  if (doc) buildSlots(doc)
  else buildAllDoctorsSlots()
}, { immediate: true })

// ── Запись (открываем SchedulePage в режиме оплаты) ──
const paymentVisible = ref(false)
const scheduleDoctorData = ref<any>(null)
const preDate = ref<string | undefined>(undefined)
const preTime = ref<string | undefined>(undefined)

function openPayment() {
  if (!selectedDate.value || !selectedTime.value) return
  const doctor = selectedDoctor.value ?? doctorList.value[0]
  if (!doctor) return
  scheduleDoctorData.value = {
    id: doctor.id,
    doctor_id: doctor.id,
    full_name: doctor.name,
    specialty: doctor.specialty,
    cabinet: doctor.cabinet,
    schedule_string: '',
    priceFirst: doctor.priceFirst,
  }
  preDate.value = selectedDate.value.format('YYYY-MM-DD')
  preTime.value = selectedTime.value
  paymentVisible.value = true
}

function onBooked() {
  paymentVisible.value = false
  selectedDate.value = null
  selectedTime.value = null
}

// ── Helpers ──
function getInitials(name: string) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('')
}

function formatDate(date: Dayjs | null) {
  if (!date) return ''
  const m = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']
  return `${date.date()} ${m[date.month()]}`
}
</script>

<style scoped>
.page {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  background: #f5faf8;
}
.page__main {
  padding: 100px 16px 140px;
  max-width: 560px;
  margin: 0 auto;
}
.page__title {
  font-size: 20px;
  font-weight: 700;
  color: #1f6f5e;
  text-align: center;
  margin-bottom: 20px;
}

/* Section spacing */
.section { margin-bottom: 20px; }
.content { display: flex; flex-direction: column; gap: 16px; }

/* ── Doctor Card ── */
.doctor-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: white;
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 2px 12px rgba(31,111,94,0.08);
}
.doctor-card__avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1f6f5e, #11ae78);
  color: white;
  font-weight: 700;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.doctor-card__body { flex: 1; min-width: 0; }
.doctor-card__name {
  font-size: 15px;
  font-weight: 700;
  color: #111827;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.doctor-card__spec {
  font-size: 13px;
  color: #1f6f5e;
  margin-top: 2px;
}
.doctor-card__meta {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.dot { color: #d1d5db; }
.rating { color: #374151; font-weight: 500; }

/* ── Calendar ── */
.calendar-block {
  background: white;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(31,111,94,0.08);
}
.calendar-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px 8px;
  border-bottom: 1px solid #f3f4f6;
}
.cal-month-title {
  font-size: 13px;
  font-weight: 700;
  color: #111827;
}
.cal-arrow {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: none;
  background: #f3f4f6;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s;
}
.cal-arrow svg { width: 14px; height: 14px; }
.cal-arrow:hover { background: #e5e7eb; }
.cal-arrow--next {
  background: #1f6f5e;
  color: white;
}
.cal-arrow--next:hover { background: #1a5e50; }

.cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 4px 10px 2px;
}
.cal-wd {
  text-align: center;
  font-size: 10px;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}
.cal-wd--weekend { color: #f87171; }

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 2px 8px 8px;
  gap: 1px;
}
.cal-day {
  position: relative;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 500;
  border-radius: 50%;
  cursor: pointer;
  color: #374151;
  transition: background 0.12s;
  user-select: none;
}
.cal-day:hover:not(.cal-day--disabled):not(.cal-day--other) {
  background: #e6f9f0;
}
.cal-day--other { color: #e5e7eb; cursor: default; }
.cal-day--disabled { opacity: 0.35; cursor: not-allowed; }
.cal-day--today { font-weight: 800; }
.cal-day--has-slots {
  border: 2px solid #11ae78;
  font-weight: 700;
  color: #1f6f5e;
}
.cal-day--selected {
  background: #1f6f5e !important;
  color: white !important;
  font-weight: 700;
  border: none;
}
.cal-dot {
  position: absolute;
  bottom: 3px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #11ae78;
}

/* ── Slots ── */
.slots-block {
  background: white;
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 2px 12px rgba(31,111,94,0.08);
}
.slots-label {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.slots-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.slot-btn {
  min-width: 72px;
  padding: 7px 12px;
  border-radius: 8px;
  border: 1.5px solid #d1fae5;
  background: #f0fdf9;
  color: #1f6f5e;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.12s;
}
.slot-btn:hover:not(:disabled) {
  background: #d1fae5;
}
.slot-btn--selected {
  background: #1f6f5e !important;
  color: white !important;
  border-color: #1f6f5e !important;
  transform: scale(1.04);
}
.slot-btn--unavailable {
  background: #f9fafb;
  color: #d1d5db;
  border-color: #f3f4f6;
  cursor: not-allowed;
}
.slots-empty {
  font-size: 13px;
  color: #9ca3af;
  text-align: center;
  padding: 8px 0;
}

/* ── Book button ── */
.book-block {
  background: white;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(31,111,94,0.08);
}
.book-summary {
  font-size: 13px;
  color: #6b7280;
  text-align: center;
  margin-bottom: 10px;
}
.book-btn {
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  border: none;
  background: #e5e7eb;
  color: #9ca3af;
  font-size: 15px;
  font-weight: 700;
  cursor: not-allowed;
  transition: all 0.2s;
}
.book-btn--ready {
  background: linear-gradient(135deg, #1f6f5e, #11ae78);
  color: white;
  cursor: pointer;
}
.book-btn--ready:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}
.book-btn--ready:active {
  transform: none;
}

/* ── Select option slot ── */
.doc-option {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}
.doc-option__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1f6f5e, #11ae78);
  color: white;
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.doc-option__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.doc-option__name {
  font-size: 13px;
  font-weight: 600;
  color: #111827;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.doc-option__meta {
  font-size: 11px;
  color: #9ca3af;
  margin-top: 1px;
}
.doc-option__rating {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  white-space: nowrap;
}

.star { color: #f59e0b; }

/* ── Empty hint ── */
.empty-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 20px;
  color: #9ca3af;
  text-align: center;
}
.empty-hint svg { width: 52px; height: 52px; color: #d1d5db; }
.empty-hint p { font-size: 14px; margin: 0; }

/* ── Transitions ── */
.fade-up-enter-active, .fade-up-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-up-enter-from { opacity: 0; transform: translateY(8px); }
.fade-up-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
