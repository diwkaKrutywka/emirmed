<template>
  <div class="select-root" ref="containerRef">
    <!-- Trigger -->
    <button
      type="button"
      class="select-trigger"
      :class="{ 'select-trigger--open': open }"
      @click="toggleOpen"
    >
      <span :class="modelValue ? 'select-trigger__value' : 'select-trigger__placeholder'">
        {{ selectedLabel }}
      </span>
      <svg
        class="select-trigger__chevron"
        :class="{ 'select-trigger__chevron--open': open }"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>

    <!-- Dropdown -->
    <Transition name="select-dropdown">
      <div v-if="open" class="select-content">
        <!-- Search -->
        <div class="select-search-wrap">
          <svg class="select-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref="searchRef"
            v-model="search"
            class="select-search-input"
            placeholder="Поиск..."
            @click.stop
            @keydown.escape="open = false"
            @keydown.enter.prevent="selectFirst"
          />
        </div>

        <div class="select-separator" />

        <!-- List -->
        <div class="select-list">
          <div
            v-for="option in filteredOptions"
            :key="option.value"
            class="select-item"
            :class="{ 'select-item--active': modelValue === option.value }"
            @click="selectOption(option)"
          >
            <!-- Check -->
            <svg
              class="select-item__check"
              :class="{ 'select-item__check--visible': modelValue === option.value }"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <polyline points="20,6 9,17 4,12" />
            </svg>

            <!-- Custom slot or default -->
            <slot name="option" :option="option">
              <div class="select-item__default">
                <span class="select-item__label">{{ option.label }}</span>
                <span v-if="option.sublabel" class="select-item__sublabel">{{ option.sublabel }}</span>
              </div>
            </slot>
          </div>

          <div v-if="filteredOptions.length === 0" class="select-empty">
            Ничего не найдено
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'

export interface SelectOption {
  value: string
  label: string
  sublabel?: string
  [key: string]: any
}

const props = defineProps<{
  modelValue: string | null
  options: SelectOption[]
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const open = ref(false)
const search = ref('')
const containerRef = ref<HTMLElement | null>(null)
const searchRef = ref<HTMLInputElement | null>(null)

const selectedLabel = computed(() => {
  if (!props.modelValue) return props.placeholder ?? 'Выбрать...'
  return props.options.find(o => o.value === props.modelValue)?.label ?? (props.placeholder ?? 'Выбрать...')
})

const filteredOptions = computed(() => {
  const q = search.value.toLowerCase().trim()
  if (!q) return props.options
  return props.options.filter(o =>
    o.label.toLowerCase().includes(q) ||
    (o.sublabel?.toLowerCase().includes(q) ?? false)
  )
})

async function toggleOpen() {
  open.value = !open.value
  if (open.value) {
    search.value = ''
    await nextTick()
    searchRef.value?.focus()
  }
}

function selectOption(option: SelectOption) {
  emit('update:modelValue', option.value)
  open.value = false
  search.value = ''
}

function selectFirst() {
  if (filteredOptions.value.length > 0) {
    selectOption(filteredOptions.value[0])
  }
}

function handleOutsideClick(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('mousedown', handleOutsideClick))
onBeforeUnmount(() => document.removeEventListener('mousedown', handleOutsideClick))
</script>

<style scoped>
.select-root {
  position: relative;
  width: 100%;
}

/* ── Trigger ── */
.select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border: 1.5px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;
  text-align: left;
}
.select-trigger:hover {
  border-color: #9ca3af;
}
.select-trigger--open,
.select-trigger:focus-visible {
  border-color: #1f6f5e;
  box-shadow: 0 0 0 3px rgba(31, 111, 94, 0.15);
  outline: none;
}

.select-trigger__placeholder {
  color: #9ca3af;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.select-trigger__value {
  color: #111827;
  font-weight: 500;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.select-trigger__chevron {
  width: 16px;
  height: 16px;
  color: #9ca3af;
  flex-shrink: 0;
  margin-left: 8px;
  transition: transform 0.2s;
}
.select-trigger__chevron--open {
  transform: rotate(180deg);
}

/* ── Dropdown ── */
.select-content {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 200;
  background: #fff;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  box-shadow: 0 10px 32px -4px rgba(0,0,0,0.12), 0 4px 8px -2px rgba(0,0,0,0.06);
  overflow: hidden;
}

/* ── Search ── */
.select-search-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
}
.select-search-icon {
  width: 14px;
  height: 14px;
  color: #9ca3af;
  flex-shrink: 0;
}
.select-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 13px;
  color: #111827;
  background: transparent;
}
.select-search-input::placeholder {
  color: #d1d5db;
}
.select-separator {
  height: 1px;
  background: #f3f4f6;
}

/* ── List ── */
.select-list {
  max-height: 260px;
  overflow-y: auto;
  padding: 4px;
}

.select-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.12s;
}
.select-item:hover {
  background: #f9fafb;
}
.select-item--active {
  background: #f0fdf7;
}

.select-item__check {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: transparent;
  transition: color 0.12s;
}
.select-item__check--visible {
  color: #1f6f5e;
}

.select-item__default {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.select-item__label {
  font-size: 14px;
  color: #111827;
  font-weight: 500;
}
.select-item__sublabel {
  font-size: 12px;
  color: #9ca3af;
}

.select-empty {
  padding: 20px;
  text-align: center;
  font-size: 13px;
  color: #9ca3af;
}

/* ── Animation ── */
.select-dropdown-enter-active,
.select-dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.select-dropdown-enter-from,
.select-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}
</style>
