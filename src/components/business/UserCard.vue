<template>
  <div class="user-card">
    <div class="user-card__header">
      <h3>{{ user.name }}</h3>
      <span class="role-tag" :class="user.role">{{ user.role === 'admin' ? '管理员' : '普通用户' }}</span>
    </div>
    <div class="user-card__body">
      <p>年龄：{{ user.age }}</p>
      <p>创建时间：{{ formatTime(user.createTime) }}</p>
    </div>
    <div class="user-card__footer">
      <BaseButton type="primary" size="small" @click="handleDetail">
        查看详情
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { UserInfo } from '@/types/api'
import BaseButton from '@/components/base/BaseButton.vue'
import { formatTime } from '@/utils/format-time'

// 定义 props
const props = defineProps({
  user: {
    type: Object as PropType<UserInfo>,
    required: true
  }
})

const router = useRouter()

// 跳转到详情页
const handleDetail = () => {
  router.push({
    name: 'UserDetail',
    params: { id: props.user.id }
  })
}
</script>

<style scoped>
.user-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
  width: 300px;
}

.user-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.role-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: white;
}

.role-tag.admin {
  background-color: #409eff;
}

.role-tag.user {
  background-color: #67c23a;
}

.user-card__body {
  margin-bottom: 12px;
}

.user-card__body p {
  margin: 4px 0;
  color: #666;
}

.user-card__footer {
  text-align: right;
}
</style>