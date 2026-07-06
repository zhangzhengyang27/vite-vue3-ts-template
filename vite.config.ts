import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import vueDevTools from 'vite-plugin-vue-devtools'
import { defineConfig, type Plugin } from 'vitest/config'

// Dev 环境轻量 mock：未接后端时提供示例数据，对接真实 API 后删除此插件即可
function devMock(): Plugin {
  return {
    name: 'dev-mock',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith('/api/users')) {
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify(
              Array.from({ length: 8 }, (_, i) => ({
                id: i + 1,
                name: `用户${i + 1}`,
                email: `user${i + 1}@example.com`,
              })),
            ),
          )
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    tailwindcss(),
    devMock(),
    AutoImport({
      // 自动引入 Vue / Vue Router / Pinia 的 API，无需手动 import
      imports: ['vue', 'vue-router', 'pinia'],
      // 生成 TS 类型声明，供 vue-tsc 识别
      dts: 'src/auto-imports.d.ts',
      // 生成 ESLint globals，避免 no-undef 误报
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.json',
      },
    }),
    Components({
      // src/components 下的组件无需 import 即可在模板中使用
      dirs: ['src/components'],
      dts: 'src/components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
  test: {
    // 单元测试环境（happy-dom 比 jsdom 更轻快）
    environment: 'happy-dom',
    // 与 auto-import 的 globals 对齐，测试里也可免 import
    globals: true,
    // 覆盖率
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,vue}'],
      exclude: ['src/**/*.d.ts', 'src/**/*.spec.ts', 'src/main.ts'],
    },
  },
})
