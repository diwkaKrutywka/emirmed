import { createApp } from 'vue'
import './style.css'
import i18n from './locales/index'
import { createPinia } from 'pinia'
import router from './router/index.ts'
import App from './App.vue'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'


const app = createApp(App)
const pinia = createPinia()

app.use(router)
app.use(i18n)

app.use(pinia)
app.mount('#app')

dayjs.locale('ru')
