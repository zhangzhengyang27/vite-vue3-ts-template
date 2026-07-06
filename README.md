# vite-vue3-ts

Vue 3 + TypeScript + Vite 生产级脚手架模板。集成 Tailwind CSS v4、Pinia、Axios 接口层、自动引入、ESLint(flat config)、Prettier、Husky + Commitlint + lint-staged，并配备 Vitest 单测与 GitHub Actions CI 门禁。

## 技术栈

| 分类 | 选型 |
|---|---|
| 框架 | Vue 3（`<script setup>` + Composition API） |
| 语言 | TypeScript 6（`strict` 开启） |
| 构建 | Vite 8 |
| 路由 | vue-router 5 |
| 状态 | Pinia 3 |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`） |
| 接口 | Axios（实例 + 拦截器 + 泛型封装） |
| 规范 | ESLint 10 + Prettier 3 + Husky + Commitlint + lint-staged + Commitizen |
| 测试 | Vitest 4 + @vue/test-utils + happy-dom |
| CI | GitHub Actions（lint → type-check → test → build） |

## 目录结构

```
src/
├── api/          接口分层（按业务模块）
├── assets/       全局样式（main.css = @import "tailwindcss"）
├── components/   全局组件（unplugin-vue-components 自动引入）
├── router/       路由（vue-router 5）
├── stores/       Pinia store（示例 counter.ts）
├── utils/        工具（request.ts = Axios 实例）
├── views/        页面级组件
├── App.vue       根组件
├── main.ts       入口（createPinia 注册）
└── auto-imports.d.ts / components.d.ts   # 自动生成，勿手改
```

## 常用脚本

```sh
pnpm install      # 安装依赖（含 husky prepare 激活 git hooks）
pnpm dev          # 启动开发服务器（:5173，含 /api/users mock）
pnpm build        # 类型检查 + 生产构建
pnpm type-check   # 仅类型检查
pnpm lint         # ESLint 修复
pnpm format       # Prettier 格式化
pnpm test         # Vitest 单测
pnpm test:watch   # 监听模式
pnpm test:coverage# 覆盖率
pnpm audit        # 依赖安全审计
```

## 工程规范

- **提交信息**：遵循 Conventional Commits（`feat:` / `fix:` / `refactor:` …）。`commit-msg` hook 自动校验，不合规会被拒绝。推荐 `pnpm commit` 走 Commitizen 交互式提交。
- **提交门禁**：`pre-commit` hook 通过 lint-staged 对暂存文件跑 `eslint --fix` + `prettier --write`。
- **CI 门禁**：PR 到 `main` 时 GitHub Actions 自动执行 `lint → type-check → test → build`，全部通过才允许合并。
- **依赖安全**：`renovate.json` 自动升级依赖；`pnpm audit` 审计供应链。
- **环境变量**：`.env.development` / `.env.production` / `.env.test`，通过 `import.meta.env.VITE_*` 读取，类型见 `env.d.ts`。

## 对接真实后端

`vite.config.ts` 中的 `devMock()` 插件仅用于 dev 环境演示。接入自有后端时：

1. 删除 `devMock()` 插件；
2. 在 `.env.*` 配置 `VITE_API_BASE_URL` 指向真实接口地址；
3. 按需扩展 `src/utils/request.ts` 的拦截器（401 跳登录、统一错误提示等）。

## 致谢

基于 `npm create vue` 脚手架扩展而来。
