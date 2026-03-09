<template>
  <div class="main-layout">
    <!-- 头部 -->
    <header class="main-layout__header">
      <h1>Vue3 + TS Demo</h1>
      <nav class="main-layout__nav">
        <router-link to="/dashboard" class="nav-link" active-class="active">
          仪表盘
        </router-link>
        <router-link to="/user-center" class="nav-link" active-class="active">
          用户中心
        </router-link>
      </nav>
    </header>

    <!-- 主体内容 -->
    <main class="main-layout__content">
      <slot />
    </main>

    <!-- 底部 -->
    <footer class="main-layout__footer">
      <p>© 2024 Vue3 + TS Demo</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
// 通用布局组件
</script>

<style scoped>
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-layout__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: #409eff;
  color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.main-layout__nav {
  display: flex;
  gap: 20px;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0 8px;
}

.nav-link.active {
  border-bottom: 2px solid white;
}

.main-layout__content {
  flex: 1;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.main-layout__footer {
  text-align: center;
  padding: 16px;
  color: #666;
  border-top: 1px solid #e5e7eb;
}
</style>