<template>
  <MainLayout>
    <div class="user-detail">
      <BaseButton type="secondary" @click="goBack">
        返回
      </BaseButton>

      <div class="detail-card" v-if="user">
        <h3>用户详情</h3>
        <table>
          <tr>
            <td>ID：</td>
            <td>{{ user.id }}</td>
          </tr>
          <tr>
            <td>姓名：</td>
            <td>{{ user.name }}</td>
          </tr>
          <tr>
            <td>年龄：</td>
            <td>{{ user.age }}</td>
          </tr>
          <tr>
            <td>角色：</td>
            <td>{{ user.role === 'admin' ? '管理员' : '普通用户' }}</td>
          </tr>
          <tr>
            <td>手机号：</td>
            <td>{{ user.phone || '未填写' }}</td>
          </tr>
          <tr>
            <td>邮箱：</td>
            <td>{{ user.email || '未填写' }}</td>
          </tr>
        </table>
      </div>

      <p v-else class="loading-tip">加载中...</p>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import type { UserInfo } from '@/types/api'
import { getUserDetail } from '@/api/user/user-api'

const router = useRouter()
const route = useRoute()

const user = ref<UserInfo | null>(null)

// 返回上一页
const goBack = () => {
  router.go(-1)
}

// 获取用户详情
const fetchUserDetail = async () => {
  const id = Number(route.params.id)
  if (!id) return

  const res = await getUserDetail(id)
  user.value = res.data
}

onMounted(() => {
  fetchUserDetail()
})
</script>

<style scoped>
.user-detail {
  padding: 20px;
}

.detail-card {
  margin-top: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
}

.detail-card h3 {
  margin-bottom: 16px;
}

table {
  border-collapse: collapse;
  width: 100%;
}

table tr {
  border-bottom: 1px solid #f2f2f2;
}

table td {
  padding: 8px 0;
}

table td:first-child {
  width: 80px;
  color: #666;
}

.loading-tip {
  margin-top: 20px;
  color: #999;
}
</style>