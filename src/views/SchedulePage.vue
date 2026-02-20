<template>
  <!-- Основная модалка расписания (скрыта когда уже перешли к оплате) -->
  <Teleport to="body">
    <div v-if="visible && !modalStep" class="modal-overlay" @click.self="handleClose">
      <div class="modal-panel">
        <!-- Инфо о докторе -->
        <div v-if="doctor" class="text-center mb-4 pt-6 px-6">
          <div class="font-bold text-lg">{{ doctor.full_name }}</div>
          <div class="text-[#11AE78]">
            {{ doctor.specialty }} / Каб. №{{ doctor.cabinet }}
          </div>
        </div>

        <!-- Календарь -->
        <div class="mb-4">
          <div class="font-semibold mb-2 text-center">{{ $t('select_appointment_date') }}</div>
          <div class="calendar-wrapper">
            <!-- Левая стрелка -->
            <button class="calendar-nav-arrow left-arrow" @click="handleMonthChange(-1)">←</button>

            <!-- Календарь -->
            <div class="mini-calendar">
              <div class="calendar-header">
                <div class="calendar-title">{{ currentMonthTitle }}</div>
              </div>
              <!-- Дни недели -->
              <div class="calendar-weekdays">
                <div v-for="wd in weekDays" :key="wd" class="weekday-cell">{{ wd }}</div>
              </div>
              <!-- Ячейки дней -->
              <div class="calendar-grid">
                <div
                  v-for="(cell, idx) in calendarCells"
                  :key="idx"
                  :class="[
                    'calendar-day',
                    cell.isCurrentMonth ? '' : 'other-month',
                    cell.isToday ? 'today' : '',
                    cell.isSelected ? 'selected' : '',
                    cell.hasSlots && !cell.isSelected ? 'has-slots' : '',
                    cell.isDisabled ? 'disabled' : '',
                  ]"
                  @click="!cell.isDisabled && cell.isCurrentMonth && selectDate(cell.date)"
                >
                  {{ cell.day }}
                  <span
                    v-if="cell.hasSlots && !cell.isSelected && cell.isCurrentMonth"
                    class="slot-dot"
                  ></span>
                </div>
              </div>
            </div>

            <!-- Правая стрелка -->
            <button class="calendar-nav-arrow right-arrow" @click="handleMonthChange(1)">→</button>
          </div>
        </div>

        <!-- Время приёма -->
        <div v-if="timeSlots.length" class="mb-4 max-w-md mx-auto">
          <div class="font-semibold mb-2 text-center">{{ $t('select_appointment_time') }}</div>
          <div class="flex flex-wrap gap-2 px-5 py-3 justify-center">
            <button
              v-for="slot in timeSlots"
              :key="slot.time"
              :class="[
                'time-slot',
                selectedTime === slot.time ? 'selected-slot' : '',
                slot.is_available ? 'available-slot' : 'unavailable-slot',
              ]"
              :disabled="!slot.is_available"
              @click="slot.is_available && (selectedTime = slot.time)"
            >
              {{ slot.time }}
            </button>
          </div>
        </div>
        <div v-else-if="selectedDate" class="mb-4 max-w-md mx-auto">
          <div class="font-semibold mb-2 text-center">{{ $t('select_appointment_time') }}</div>
          <div class="text-center text-gray-500 px-5 py-3">
            {{ $t('no_available_slots') }}
          </div>
        </div>

        <!-- Записаться -->
        <div class="text-center flex items-center justify-center pb-4">
          <button
            class="book-btn"
            :disabled="!selectedDate || !selectedTime"
            @click="bookAppointment"
          >
            {{ $t('book_appointment_button') }}
          </button>
        </div>

        <!-- Кнопка закрыть -->
        <div class="bg-[#E8F4F2] flex justify-center">
          <div
            class="text-center my-4 bg-white border-2 border-[#11AE78] rounded-full px-6 py-2 text-[#11AE78] font-bold cursor-pointer"
            @click="handleClose"
          >
            {{ $t('close_button_text') }}
          </div>
        </div>
      </div>
    </div>
  </Teleport>

  <!-- ===== СТРАНИЦА ОПЛАТЫ ===== -->
  <Teleport to="body">
    <div v-if="modalStep === 'payment'" class="pay-overlay">
      <div class="pay-page">

        <!-- Шапка -->
        <div class="pay-header">
          <button class="pay-back" @click="cancelFlow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <span class="pay-header-title">Подтверждение записи</span>
        </div>

        <!-- Карточка врача -->
        <div class="pay-doctor">
          <div class="pay-doctor-avatar">{{ getDocInitials(doctor?.full_name) }}</div>
          <div class="pay-doctor-info">
            <div class="pay-doctor-name">{{ doctor?.full_name }}</div>
            <div class="pay-doctor-spec">{{ doctor?.specialty }}</div>
            <div class="pay-doctor-cabinet">{{ doctor?.cabinet }}</div>
          </div>
        </div>

        <!-- Детали записи -->
        <div class="pay-details">
          <div class="pay-detail-row">
            <div class="pay-detail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <div>
              <div class="pay-detail-label">Дата</div>
              <div class="pay-detail-value">{{ formatDate(selectedDate) }}</div>
            </div>
          </div>
          <div class="pay-detail-row">
            <div class="pay-detail-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
            </div>
            <div>
              <div class="pay-detail-label">Время</div>
              <div class="pay-detail-value">{{ selectedTime }}</div>
            </div>
          </div>
        </div>

        <!-- Стоимость -->
        <div class="pay-price-block">
          <div class="pay-price-label">Стоимость первичного приёма</div>
          <div class="pay-price-amount">{{ doctor?.priceFirst ? doctor.priceFirst.toLocaleString() : '5 000' }} тг</div>
        </div>

        <!-- Кнопки -->
        <div class="pay-actions">
          <button class="pay-submit-btn" :disabled="isProcessing" @click="handlePay">
            <span v-if="isProcessing" class="pay-spinner"></span>
            <span>{{ isProcessing ? 'Ожидаем оплату...' : 'Оплатить' }}</span>
          </button>
          <button class="pay-cancel-btn" @click="cancelFlow">Отмена</button>
        </div>

      </div>
    </div>
  </Teleport>

  <!-- ===== СТРАНИЦА ОШИБКИ ОПЛАТЫ ===== -->
  <Teleport to="body">
    <div v-if="modalStep === 'failed'" class="pay-overlay">
      <div class="pay-page failed-page">
        <div class="failed-icon-wrap">
          <div class="failed-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </div>
        </div>
        <h2 class="failed-title">Оплата не прошла</h2>
        <p class="failed-text">Извините, оплата не прошла.<br>Пожалуйста, обратитесь в регистратуру.</p>
        <div class="failed-actions">
          <button class="pay-submit-btn" @click="retryPayment">Попробовать снова</button>
          <button class="pay-cancel-btn" @click="cancelFlow">Закрыть</button>
        </div>
      </div>
    </div>
  </Teleport>

  <!-- ===== СТРАНИЦА УСПЕХА ===== -->
  <Teleport to="body">
    <div v-if="modalStep === 'thankyou'" class="pay-overlay">
      <div class="pay-page success-page">

        <!-- Иконка успеха -->
        <div class="success-icon-wrap">
          <div class="success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20,6 9,17 4,12"/></svg>
          </div>
        </div>

        <h2 class="success-title">Вы записаны!</h2>
        <p class="success-subtitle">Оплата прошла успешно</p>

        <!-- Талон -->
        <div class="ticket">
          <div class="ticket-header-row">
            <span class="ticket-title">Талон на приём</span>
            <span class="ticket-badge">Оплачено</span>
          </div>

          <div class="ticket-item">
            <span class="ticket-item-label">Врач</span>
            <span class="ticket-item-val">{{ doctor?.full_name }}</span>
          </div>
          <div class="ticket-divider"></div>
          <div class="ticket-item">
            <span class="ticket-item-label">Специальность</span>
            <span class="ticket-item-val">{{ doctor?.specialty }}</span>
          </div>
          <div class="ticket-divider"></div>
          <div class="ticket-item">
            <span class="ticket-item-label">Дата</span>
            <span class="ticket-item-val">{{ formatDate(selectedDate) }}</span>
          </div>
          <div class="ticket-divider"></div>
          <div class="ticket-item">
            <span class="ticket-item-label">Время</span>
            <span class="ticket-item-val">{{ selectedTime }}</span>
          </div>
          <div class="ticket-divider"></div>
          <div class="ticket-item">
            <span class="ticket-item-label">Кабинет</span>
            <span class="ticket-item-val">{{ doctor?.cabinet }}</span>
          </div>
          <div class="ticket-divider"></div>
          <div class="ticket-item">
            <span class="ticket-item-label">Стоимость</span>
            <span class="ticket-item-price">{{ doctor?.priceFirst ? doctor.priceFirst.toLocaleString() : '5 000' }} тг</span>
          </div>
        </div>

        <button class="pay-submit-btn home-btn" @click="closeAll">На главную</button>

      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { ref, computed, watch } from "vue";
import { useRouter } from "vue-router";
import dayjs, { Dayjs } from "dayjs";
import { useI18n } from "vue-i18n";

const monthNames = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

interface Doctor {
  id: string;
  doctor_id: string;
  full_name: string;
  specialty: string;
  cabinet: string;
  [key: string]: any;
}

const props = defineProps<{
  visible: boolean;
  doctor: Doctor | null;
  preDate?: string;
  preTime?: string;
}>();

const emit = defineEmits(["update:visible", "booked"]);

useI18n();
const router = useRouter();

const selectedDate = ref<Dayjs | null>(dayjs());
const selectedTime = ref<string | null>(null);
const timeSlots = ref<any[]>([]);
const currentMonth = ref<Dayjs>(dayjs());

const allLoadedSlots = ref<Map<string, { slots: any[] }>>(new Map());

// Шаги модалки: null → 'payment' → 'thankyou' | 'failed'
const modalStep = ref<'payment' | 'done' | 'thankyou' | 'failed' | null>(null);
const isProcessing = ref(false);
const patientData = ref({ name: "", phone: "", email: "", notes: "" });

// Хардкод слоты
const hardcodedTimeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
];

// Заголовок месяца
const currentMonthTitle = computed(() => {
  const m = currentMonth.value;
  return `${monthNames[m.month()]} ${m.year()}`;
});

// Ячейки календаря (42 = 6 рядов * 7 дней)
const calendarCells = computed(() => {
  const month = currentMonth.value;
  const firstDay = month.startOf('month');
  const lastDay = month.endOf('month');

  // dayjs .day(): 0=Вс, нужно сдвинуть для Пн=0
  let startOffset = firstDay.day() - 1;
  if (startOffset < 0) startOffset = 6;

  const cells: Array<{
    day: number;
    date: Dayjs;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
    hasSlots: boolean;
    isDisabled: boolean;
  }> = [];

  const today = dayjs().startOf('day');

  // Дни предыдущего месяца
  const prevMonth = firstDay.subtract(1, 'day');
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = prevMonth.subtract(i, 'day');
    cells.push({
      day: d.date(),
      date: d,
      isCurrentMonth: false,
      isToday: false,
      isSelected: false,
      hasSlots: false,
      isDisabled: true,
    });
  }

  // Дни текущего месяца
  for (let d = 1; d <= lastDay.date(); d++) {
    const date = month.date(d);
    const dateKey = date.format('YYYY-MM-DD');
    const isDisabled = date.isBefore(today);
    const hasSlots = allLoadedSlots.value.has(dateKey);
    cells.push({
      day: d,
      date,
      isCurrentMonth: true,
      isToday: date.isSame(today, 'day'),
      isSelected: selectedDate.value ? date.isSame(selectedDate.value, 'day') : false,
      hasSlots: hasSlots && !isDisabled,
      isDisabled,
    });
  }

  // Добиваем до 42 ячеек
  const remaining = 42 - cells.length;
  for (let i = 1; i <= remaining; i++) {
    const d = lastDay.add(i, 'day');
    cells.push({
      day: d.date(),
      date: d,
      isCurrentMonth: false,
      isToday: false,
      isSelected: false,
      hasSlots: false,
      isDisabled: true,
    });
  }

  return cells;
});

function handleClose() {
  modalStep.value = null;
  emit("update:visible", false);
}

function generateMonthSlots() {
  allLoadedSlots.value.clear();

  const today = dayjs();
  const monthStart = currentMonth.value.startOf('month');
  const monthEnd = currentMonth.value.endOf('month');
  const beginDate = monthStart.isBefore(today) ? today : monthStart;

  let current = beginDate;
  while (current.isBefore(monthEnd) || current.isSame(monthEnd, 'day')) {
    const dayOfWeek = current.day();
    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
      const dateKey = current.format('YYYY-MM-DD');
      const slots = hardcodedTimeSlots.map(time => ({ time, is_available: true }));
      allLoadedSlots.value.set(dateKey, { slots });
    }
    current = current.add(1, 'day');
  }
}

// Инициализация при открытии модалки
watch(
  () => props.visible,
  (vis) => {
    if (vis && props.doctor) {
      modalStep.value = null;
      if (props.preDate && props.preTime) {
        // Режим только оплаты — сразу к платёжному шагу
        selectedDate.value = dayjs(props.preDate);
        selectedTime.value = props.preTime;
        patientData.value = { name: "Амандыков Алмаз", phone: "+7 777 123-45-67", email: "almaz@email.com", notes: "" };
        modalStep.value = 'payment';
      } else {
        selectedDate.value = dayjs();
        currentMonth.value = dayjs();
        selectedTime.value = null;
        generateMonthSlots();
        filterSlotsByDate(selectedDate.value);
      }
    }
  }
);

function filterSlotsByDate(date: Dayjs) {
  if (!date) {
    timeSlots.value = [];
    selectedTime.value = null;
    return;
  }
  const dateKey = date.format('YYYY-MM-DD');
  const dateData = allLoadedSlots.value.get(dateKey);
  timeSlots.value = dateData ? [...dateData.slots] : [];
  selectedTime.value = null;
}

function handleMonthChange(direction: number) {
  currentMonth.value = currentMonth.value.add(direction, 'month');
  generateMonthSlots();
  // Если выбранная дата в новом месяце — обновим слоты, иначе очищаем
  if (selectedDate.value && selectedDate.value.isSame(currentMonth.value, 'month')) {
    filterSlotsByDate(selectedDate.value);
  } else {
    timeSlots.value = [];
    selectedTime.value = null;
  }
}

function selectDate(date: Dayjs) {
  if (date.isBefore(dayjs().startOf('day'))) return;
  selectedDate.value = date;
  filterSlotsByDate(date);
}

function bookAppointment() {
  if (!selectedDate.value || !selectedTime.value || !props.doctor) return;

  patientData.value = {
    name: "Амандыков Алмаз",
    phone: "+7 777 123-45-67",
    email: "almaz@email.com",
    notes: "",
  };
  modalStep.value = 'payment';
}

function handlePay() {
  isProcessing.value = true;
  setTimeout(() => {
    isProcessing.value = false;
    if (Math.random() < 0.3) {
      modalStep.value = 'failed';
    } else {
      modalStep.value = 'thankyou';
    }
  }, 1500);
}

function retryPayment() {
  modalStep.value = 'payment';
}

function getDocInitials(name?: string): string {
  if (!name) return '?';
  return name.split(' ').slice(0, 2).map(w => w[0]).join('');
}

function closeAll() {
  modalStep.value = null;
  emit("booked", {
    doctorId: props.doctor?.doctor_id,
    date: selectedDate.value?.format("YYYY-MM-DD"),
    time: selectedTime.value,
    patientData: patientData.value,
  });
  handleClose();
  router.push("/");
}

function cancelFlow() {
  modalStep.value = null;
}

function formatDate(date: Dayjs | null) {
  if (!date) return "";
  const months = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];
  return `${date.date()} ${months[date.month()]} ${date.year()}`;
}
</script>

<style scoped>
/* ===== OVERLAY ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* ===== ОСНОВНАЯ МОДАЛКА ===== */
.modal-panel {
  background: white;
  width: 95%;
  max-width: 600px;
  max-height: 85vh;
  overflow-y: auto;
  border-radius: 16px;
}

/* ===== КАЛЕНДАРЬ ===== */
.calendar-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 16px;
}

.calendar-nav-arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s;
}

.left-arrow {
  background: #f5f5f5;
  color: #666;
}
.left-arrow:hover {
  background: #e0e0e0;
}
.right-arrow {
  background: #11ae78;
  color: white;
}
.right-arrow:hover {
  background: #0f9d6b;
}

.mini-calendar {
  width: 100%;
  max-width: 340px;
  border-radius: 12px;
  overflow: hidden;
  background: #e8f4f2;
}

.calendar-header {
  background: white;
  text-align: center;
  padding: 10px;
  border-radius: 12px 12px 0 0;
}

.calendar-title {
  color: #11ae78;
  font-weight: 700;
  font-size: 16px;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 4px 8px;
}

.weekday-cell {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #11ae78;
  padding: 4px 0;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 4px 8px 8px;
  gap: 2px;
}

.calendar-day {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.15s;
}

.calendar-day:hover:not(.disabled):not(.other-month) {
  background: #d1f3e5;
}

.calendar-day.other-month {
  color: #ccc;
  cursor: default;
}

.calendar-day.disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.calendar-day.today {
  font-weight: 700;
}

.calendar-day.selected {
  background: #11ae78;
  color: white;
  font-weight: 700;
}

.calendar-day.has-slots {
  border: 2px solid #11ae78;
  font-weight: 600;
}

.slot-dot {
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 5px;
  height: 5px;
  background: #11ae78;
  border-radius: 50%;
}

/* ===== ТАЙМ-СЛОТЫ ===== */
.time-slot {
  min-width: 80px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #11ae78;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  transition: all 0.15s;
}

.available-slot {
  background: #11ae78;
  color: white;
  border-color: #11ae78;
}
.available-slot:hover {
  background: #0f9d6b;
}

.unavailable-slot {
  background: #f5f5f5;
  color: #999;
  border-color: #d9d9d9;
  cursor: not-allowed;
}

.selected-slot {
  background: #0c593e;
  color: white;
  border-color: #0c593e;
  font-weight: 700;
  transform: scale(1.05);
}

/* ===== КНОПКА ЗАПИСАТЬСЯ ===== */
.book-btn {
  background: #0c593e;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 12px 32px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.book-btn:hover:not(:disabled) {
  background: #0a4a33;
}
.book-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ===== МОДАЛКА ПОДТВЕРЖДЕНИЯ ===== */
.confirm-panel {
  background: white;
  width: 95%;
  max-width: 480px;
  border-radius: 16px;
  overflow: hidden;
}

.confirm-header {
  padding: 20px 24px 12px;
}
.confirm-title {
  font-size: 22px;
  font-weight: 700;
  color: #11ae78;
  margin: 0;
}

.confirm-info {
  padding: 0 24px;
}
.info-row {
  margin-bottom: 12px;
}
.info-label {
  font-size: 13px;
  color: #9ca3af;
  margin-bottom: 2px;
}
.info-value {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}
.info-divider {
  height: 1px;
  background: #e5e7eb;
  margin-top: 8px;
}

.confirm-instruction {
  padding: 12px 24px;
  font-size: 13px;
  color: #9ca3af;
  line-height: 1.5;
}

.confirm-btn {
  background: #0c593e;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 10px 32px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.confirm-btn:hover:not(:disabled) {
  background: #0a4a33;
}

.confirm-footer {
  background: #e8f4f2;
  padding: 12px 24px;
  display: flex;
  gap: 12px;
}

.footer-back-btn {
  flex: 1;
  background: linear-gradient(135deg, #0c593e, #11ae78);
  color: white;
  border: none;
  border-radius: 20px;
  padding: 8px 16px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.footer-back-btn:hover {
  background: linear-gradient(135deg, #0a4a33, #0f9d6b);
}

.footer-close-btn {
  flex: 1;
  background: white;
  color: #11ae78;
  border: 2px solid #11ae78;
  border-radius: 20px;
  padding: 8px 16px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.footer-close-btn:hover {
  background: #f0fdf4;
}

/* ===== КНОПКА ОПЛАТИТЬ ===== */
.pay-btn {
  background: #0c593e;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 12px 40px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.pay-btn:hover:not(:disabled) {
  background: #0a4a33;
}
.pay-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.price-value {
  font-size: 20px;
  font-weight: 700;
  color: #0c593e;
}

/* ===== МОДАЛКА ГОТОВО ===== */
.done-panel {
  text-align: center;
  padding-top: 32px;
}
.done-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 12px;
  background: #11ae78;
  color: white;
  border-radius: 50%;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.done-title {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 4px;
}
.done-text {
  color: #6b7280;
  font-size: 15px;
  margin: 0;
}

/* ===== МОДАЛКА СПАСИБО ===== */
.thankyou-panel {
  text-align: center;
  padding-top: 32px;
}
.thankyou-icon {
  font-size: 48px;
  margin-bottom: 8px;
}
.thankyou-title {
  font-size: 22px;
  font-weight: 700;
  color: #11ae78;
  margin: 0 0 4px;
}
.thankyou-text {
  color: #6b7280;
  font-size: 15px;
  margin: 0 0 16px;
}

/* ===== СТРАНИЦА ОПЛАТЫ / УСПЕХА ===== */
.pay-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1100;
  padding: 16px;
}

.pay-page {
  background: #fff;
  width: 100%;
  max-width: 480px;
  max-height: 92vh;
  border-radius: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/* Шапка */
.pay-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 20px 14px;
  border-bottom: 1px solid #f3f4f6;
  flex-shrink: 0;
}
.pay-back {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: none;
  background: #f3f4f6;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.pay-back svg { width: 16px; height: 16px; }
.pay-back:hover { background: #e5e7eb; }
.pay-header-title {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

/* Карточка врача */
.pay-doctor {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border-bottom: 1px solid #f3f4f6;
}
.pay-doctor-avatar {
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
.pay-doctor-name {
  font-size: 15px;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
}
.pay-doctor-spec {
  font-size: 13px;
  color: #1f6f5e;
  margin-top: 2px;
}
.pay-doctor-cabinet {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 2px;
}

/* Детали */
.pay-details {
  padding: 14px 20px;
  display: flex;
  gap: 12px;
  border-bottom: 1px solid #f3f4f6;
}
.pay-detail-row {
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #f9fafb;
  border-radius: 10px;
  padding: 12px;
}
.pay-detail-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #e6f9f0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.pay-detail-icon svg { width: 15px; height: 15px; color: #1f6f5e; }
.pay-detail-label {
  font-size: 11px;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.pay-detail-value {
  font-size: 14px;
  font-weight: 700;
  color: #111827;
  margin-top: 2px;
}

/* Цена */
.pay-price-block {
  margin: 14px 20px;
  background: linear-gradient(135deg, #f0fdf7, #e6f9f0);
  border: 1.5px solid #d1fae5;
  border-radius: 14px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pay-price-label {
  font-size: 13px;
  color: #4b7a6c;
  font-weight: 500;
}
.pay-price-amount {
  font-size: 22px;
  font-weight: 800;
  color: #0c593e;
}

/* Кнопки */
.pay-actions {
  padding: 4px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.pay-submit-btn {
  width: 100%;
  padding: 15px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #1f6f5e, #11ae78);
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.pay-submit-btn:hover:not(:disabled) { opacity: 0.92; }
.pay-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.pay-cancel-btn {
  width: 100%;
  padding: 13px;
  border-radius: 12px;
  border: 1.5px solid #e5e7eb;
  background: white;
  color: #6b7280;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.pay-cancel-btn:hover { background: #f9fafb; }

/* Спиннер */
.pay-spinner {
  width: 18px;
  height: 18px;
  border: 2.5px solid rgba(255,255,255,0.35);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ===== СТРАНИЦА УСПЕХА ===== */
.success-page {
  align-items: center;
  padding: 32px 20px 24px;
  text-align: center;
}
.success-icon-wrap {
  margin-bottom: 16px;
}
.success-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1f6f5e, #11ae78);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: 0 8px 24px rgba(17, 174, 120, 0.35);
}
.success-icon svg { width: 32px; height: 32px; color: white; }
.success-title {
  font-size: 24px;
  font-weight: 800;
  color: #111827;
  margin: 0 0 6px;
}
.success-subtitle {
  font-size: 14px;
  color: #9ca3af;
  margin: 0 0 20px;
}

/* Талон */
.ticket {
  width: 100%;
  background: #f9fdfb;
  border: 2px dashed #11ae78;
  border-radius: 16px;
  padding: 16px;
  text-align: left;
  margin-bottom: 20px;
}
.ticket-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #d1fae5;
}
.ticket-title {
  font-size: 14px;
  font-weight: 700;
  color: #0c593e;
}
.ticket-badge {
  font-size: 11px;
  font-weight: 700;
  color: #1f6f5e;
  background: #d1fae5;
  padding: 3px 8px;
  border-radius: 20px;
}
.ticket-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 7px 0;
}
.ticket-item-label {
  font-size: 13px;
  color: #9ca3af;
}
.ticket-item-val {
  font-size: 13px;
  font-weight: 600;
  color: #1f2937;
  text-align: right;
  max-width: 55%;
}
.ticket-item-price {
  font-size: 15px;
  font-weight: 800;
  color: #0c593e;
}
.ticket-divider {
  height: 1px;
  background: #f3f4f6;
}

.home-btn {
  margin-top: 0;
}

/* ===== СТРАНИЦА ОШИБКИ ОПЛАТЫ ===== */
.failed-page {
  align-items: center;
  padding: 40px 20px 28px;
  text-align: center;
}
.failed-icon-wrap {
  margin-bottom: 16px;
}
.failed-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #dc2626, #ef4444);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: 0 8px 24px rgba(220, 38, 38, 0.3);
}
.failed-icon svg { width: 32px; height: 32px; color: white; }
.failed-title {
  font-size: 22px;
  font-weight: 800;
  color: #111827;
  margin: 0 0 10px;
}
.failed-text {
  font-size: 15px;
  color: #6b7280;
  margin: 0 0 24px;
  line-height: 1.6;
}
.failed-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
