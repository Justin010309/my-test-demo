// src/router/index.ts
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
// 导入页面组件（TS支持@路径别名，官方模板已配置）
import Home from '@/views/Home.vue'
import NotFound from '@/views/NotFound.vue'
 
// 路由规则：用RouteRecordRaw约束类型，避免路由配置错误
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    // 路由懒加载（TS自动识别类型，无需额外约束）
    component: () => import('@/views/About.vue')
  },
  // 404兜底路由（TS版写法和JS一致，类型由RouteRecordRaw约束）
  {
    path: '/:pathMatch(.*)*',
    component: NotFound
  }
]
 
// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
 
export default router