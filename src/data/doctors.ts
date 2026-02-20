export interface Department {
  id: string
  nameKey: string
  descKey: string
  color: 'emerald' | 'cyan' | 'violet' | 'rose' | 'gold' | 'teal'
  icon: string // SVG path d attribute
}

export interface Doctor {
  id: string
  departmentId: string
  name: string
  specialty: string
  cabinet: string
  rating: number
  priceFirst: number
  priceFollowUp: number
  experience: number
  category: string
  education: string
  schedule: string
  availableDays: number[] // 0=Sun..6=Sat
  timeSlots: string[]
}

export const departments: Department[] = [
  {
    id: 'therapy',
    nameKey: 'specialties.therapy',
    descKey: 'specialty_descriptions.therapy',
    color: 'emerald',
    icon: 'M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15a2.25 2.25 0 0 1 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75',
  },
  {
    id: 'cardiology',
    nameKey: 'specialties.cardiology',
    descKey: 'specialty_descriptions.cardiology',
    color: 'rose',
    icon: 'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z',
  },
  {
    id: 'neurology',
    nameKey: 'specialties.neurology',
    descKey: 'specialty_descriptions.neurology',
    color: 'violet',
    icon: 'M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
  },
  {
    id: 'surgery',
    nameKey: 'specialties.surgery',
    descKey: 'specialty_descriptions.surgery',
    color: 'cyan',
    icon: 'M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z',
  },
  {
    id: 'ophthalmology',
    nameKey: 'specialties.ophthalmology',
    descKey: 'specialty_descriptions.ophthalmology',
    color: 'teal',
    icon: 'M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  },
  {
    id: 'pediatrics',
    nameKey: 'specialties.pediatrics',
    descKey: 'specialty_descriptions.pediatrics',
    color: 'gold',
    icon: 'M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z',
  },
]

export const doctors: Doctor[] = [
  // Therapy
  {
    id: 'd1',
    departmentId: 'therapy',
    name: 'Туктубаева Салтанат Гомаровна',
    specialty: 'Терапевт',
    cabinet: 'Каб.№230',
    rating: 4.8,
    priceFirst: 5000,
    priceFollowUp: 3500,
    experience: 12,
    category: 'Высшая категория',
    education: 'КазНМУ им. Асфендиярова',
    schedule: 'Пн, ср, пт — 12:00-19:00\nВт, чт — 8:00-15:30',
    availableDays: [1, 2, 3, 4, 5],
    timeSlots: ['8:30', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00'],
  },
  {
    id: 'd2',
    departmentId: 'therapy',
    name: 'Ахметов Нурлан Серикович',
    specialty: 'Терапевт',
    cabinet: 'Каб.№215',
    rating: 4.5,
    priceFirst: 4500,
    priceFollowUp: 3000,
    experience: 8,
    category: 'Первая категория',
    education: 'Медицинский университет Астана',
    schedule: 'Пн-Пт — 8:00-16:00',
    availableDays: [1, 2, 3, 4, 5],
    timeSlots: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'],
  },
  // Cardiology
  {
    id: 'd3',
    departmentId: 'cardiology',
    name: 'Жумабекова Айгуль Маратовна',
    specialty: 'Кардиолог',
    cabinet: 'Каб.№310',
    rating: 4.9,
    priceFirst: 7000,
    priceFollowUp: 5000,
    experience: 18,
    category: 'Высшая категория',
    education: 'КазНМУ им. Асфендиярова',
    schedule: 'Пн, ср, пт — 9:00-17:00',
    availableDays: [1, 3, 5],
    timeSlots: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
  },
  {
    id: 'd4',
    departmentId: 'cardiology',
    name: 'Сериков Бауыржан Кайратович',
    specialty: 'Кардиолог',
    cabinet: 'Каб.№312',
    rating: 4.6,
    priceFirst: 6500,
    priceFollowUp: 4500,
    experience: 10,
    category: 'Первая категория',
    education: 'Медицинский университет Семей',
    schedule: 'Вт, чт — 8:00-16:00',
    availableDays: [2, 4],
    timeSlots: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'],
  },
  // Neurology
  {
    id: 'd5',
    departmentId: 'neurology',
    name: 'Касымова Динара Ерлановна',
    specialty: 'Невролог',
    cabinet: 'Каб.№405',
    rating: 4.7,
    priceFirst: 6000,
    priceFollowUp: 4000,
    experience: 14,
    category: 'Высшая категория',
    education: 'КазНМУ им. Асфендиярова',
    schedule: 'Пн-Пт — 9:00-17:00',
    availableDays: [1, 2, 3, 4, 5],
    timeSlots: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00'],
  },
  // Surgery
  {
    id: 'd6',
    departmentId: 'surgery',
    name: 'Байжанов Ермек Тимурович',
    specialty: 'Хирург',
    cabinet: 'Каб.№120',
    rating: 4.8,
    priceFirst: 8000,
    priceFollowUp: 5500,
    experience: 20,
    category: 'Высшая категория',
    education: 'КазНМУ им. Асфендиярова',
    schedule: 'Пн, ср, пт — 8:00-15:00',
    availableDays: [1, 3, 5],
    timeSlots: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30'],
  },
  {
    id: 'd7',
    departmentId: 'surgery',
    name: 'Оспанова Гульнар Болатовна',
    specialty: 'Хирург',
    cabinet: 'Каб.№122',
    rating: 4.4,
    priceFirst: 7000,
    priceFollowUp: 5000,
    experience: 7,
    category: 'Вторая категория',
    education: 'Медицинский университет Караганда',
    schedule: 'Вт, чт — 9:00-17:00',
    availableDays: [2, 4],
    timeSlots: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
  },
  // Ophthalmology
  {
    id: 'd8',
    departmentId: 'ophthalmology',
    name: 'Нурланова Асель Канатовна',
    specialty: 'Офтальмолог',
    cabinet: 'Каб.№508',
    rating: 4.6,
    priceFirst: 5500,
    priceFollowUp: 3500,
    experience: 9,
    category: 'Первая категория',
    education: 'КазНМУ им. Асфендиярова',
    schedule: 'Пн-Пт — 8:00-16:00',
    availableDays: [1, 2, 3, 4, 5],
    timeSlots: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'],
  },
  // Pediatrics
  {
    id: 'd9',
    departmentId: 'pediatrics',
    name: 'Муратова Камила Даулетовна',
    specialty: 'Педиатр',
    cabinet: 'Каб.№601',
    rating: 4.9,
    priceFirst: 4500,
    priceFollowUp: 3000,
    experience: 15,
    category: 'Высшая категория',
    education: 'КазНМУ им. Асфендиярова',
    schedule: 'Пн-Пт — 8:00-17:00',
    availableDays: [1, 2, 3, 4, 5],
    timeSlots: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
  },
  {
    id: 'd10',
    departmentId: 'pediatrics',
    name: 'Сатыбалдиев Арман Жанатович',
    specialty: 'Педиатр',
    cabinet: 'Каб.№603',
    rating: 4.3,
    priceFirst: 4000,
    priceFollowUp: 2500,
    experience: 5,
    category: 'Вторая категория',
    education: 'Медицинский университет Астана',
    schedule: 'Пн, ср, пт — 9:00-17:00',
    availableDays: [1, 3, 5],
    timeSlots: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
  },
]

export function getDoctorsByDepartment(departmentId: string): Doctor[] {
  return doctors.filter(d => d.departmentId === departmentId)
}

export function getDepartmentById(id: string): Department | undefined {
  return departments.find(d => d.id === id)
}

export function getDoctorById(id: string): Doctor | undefined {
  return doctors.find(d => d.id === id)
}
