/// <reference types="vite/client" />

// 自定义环境变量类型声明（与 .env.* 中的 VITE_ 变量对应）
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
