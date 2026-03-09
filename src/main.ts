import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router'
import pinia from '@/store/index'

// 引入全局样式
import '@/assets/styles/global.scss'

const app = createApp(App)

// 安装插件
app.use(pinia)
app.use(router)

app.mount('#app')
