import { ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import type { UserInfo } from '@/types/api'

// 组合式函数：处理用户相关逻辑
export function useUser() {
  const userStore = useUserStore()
  const loading = ref(false)

  // 加载用户列表
  const loadUserList = async () => {
    loading.value = true
    try {
      await userStore.fetchUserList()
    } finally {
      loading.value = false
    }
  }

  // 获取单个用户信息
  const getUserById = (id: number): UserInfo | undefined => {
    return userStore.userList.find(item => item.id === id)
  }

  return {
    loading,
    userList: userStore.userList,
    currentUser: userStore.currentUser,
    loadUserList,
    getUserById,
    setCurrentUser: userStore.setCurrentUser
  }
}