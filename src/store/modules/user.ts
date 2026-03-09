import { defineStore } from 'pinia'
import type { UserInfo } from '@/types/api'
import { getUserList } from '@/api/user/user-api'

// 用户 Store
export const useUserStore = defineStore('user', {
  state: () => ({
    userList: [] as UserInfo[],
    currentUser: null as UserInfo | null,
    token: '',
    username: '',
    test: ''
  }),
  // 计算属性
  getters: {
    fullName: (state) => `用户：${state.username}`
  },
  actions: {
    // 获取用户列表
    async fetchUserList() {
      try {
        const res = await getUserList()
        this.userList = res.data
      } catch (error) {
        console.error('获取用户列表失败：', error)
      }
    },
    // 设置当前用户
    setCurrentUser(user: UserInfo) {
      this.currentUser = user
    },
    setUserInfo(token: string, username: string) {
      this.token = token
      this.username = username
      this.test = '333'
    },
    clearUserInfo() {
      this.token = ''
      this.username = ''
    }
  },
  persist: {
    // key: 'my-custom-key',
    storage: sessionStorage,
    paths: ['token', 'username'],
    serializer: {
      serialize: (state) => JSON.stringify(state),
      deserialize: (data) => JSON.parse(data),
    },
  }
})