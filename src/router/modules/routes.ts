import type { RouteRecordRaw } from 'vue-router'

// 路由规则
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/dashboard/index.vue'),
    meta: {
      title: '仪表盘'
    }
  },
  {
    path: '/user-center',
    name: 'UserCenter',
    component: () => import('@/views/user-center/index.vue'),
    meta: {
      title: '用户中心'
    },
    children: [
      {
        path: 'detail/:id',
        name: 'UserDetail',
        component: () => import('@/views/user-center/UserDetail.vue'),
        meta: {
          title: '用户详情'
        }
      }
    ]
  }
]

export default routes