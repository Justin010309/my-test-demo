<template>
  <MainLayout>
    <div class="dashboard">
      <h2>仪表盘</h2>
      <BaseButton type="secondary" @click="goToUserCenter">
        进入用户中心
      </BaseButton>

      <div>
        <div>用户名：{{ userStore.username }}</div>
        <div>Token：{{ userStore.token }}</div>
        <button @click="setInfo">设置用户信息</button>
        <button @click="clearInfo">清空用户信息</button>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { useUserStore } from '@/store/modules/user'
const userStore : any = useUserStore()

// 设置信息（会自动持久化到本地）
const setInfo = () => {
  userStore.setUserInfo('123456', '张三')
  // sessionStorage.setItem('token', '123456')
}

// 清空信息（本地存储也会同步清空）
const clearInfo = () => {
  userStore.clearUserInfo()
}

const router = useRouter()

// 跳转到用户中心
const goToUserCenter = () => {
  router.push('/user-center')
}
</script>

<style scoped>
.dashboard {
  padding: 20px;
  text-align: center;
}

.dashboard h2 {
  margin-bottom: 20px;
  color: #333;
}
</style>