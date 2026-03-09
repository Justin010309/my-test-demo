/// <reference types="vite/client" />

// 扩展 Vite 环境变量的类型
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
  // 更多自定义变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}