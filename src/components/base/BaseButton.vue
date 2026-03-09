<template>
  <button
    class="base-button"
    :class="[type, size]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

// 定义 props
const props = defineProps({
  type: {
    type: String as PropType<'primary' | 'secondary' | 'danger'>,
    default: 'primary'
  },
  size: {
    type: String as PropType<'small' | 'medium' | 'large'>,
    default: 'medium'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

// 定义事件
defineEmits(['click'])
</script>

<style scoped>
.base-button {
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

/* 类型样式 */
.primary {
  background-color: #409eff;
  color: white;
}

.secondary {
  background-color: #67c23a;
  color: white;
}

.danger {
  background-color: #f56c6c;
  color: white;
}

/* 大小样式 */
.small {
  padding: 4px 8px;
  font-size: 12px;
}

.medium {
  padding: 8px 16px;
  font-size: 14px;
}

.large {
  padding: 12px 24px;
  font-size: 16px;
}

/* 禁用样式 */
.base-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>