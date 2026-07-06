<script setup lang="ts">
// ref / onMounted 由 unplugin-auto-import 自动引入（vue preset），无需手动 import
import { getUserList, type User } from '@/api/user'

const users = ref<User[]>([])
const loading = ref(false)

async function loadUsers() {
  loading.value = true
  try {
    users.value = await getUserList()
  } catch {
    // 演示：未接真实后端时请求会失败，属正常现象
    users.value = []
  } finally {
    loading.value = false
  }
}

onMounted(loadUsers)
</script>

<template>
  <section class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold">Home</h1>
      <p class="text-gray-600">
        Vite + Vue 3 + TS + Tailwind v4 + Pinia + AutoImport starter template.
      </p>
    </div>

    <!-- 组件自动导入：CounterPanel 无需 import 即可使用 -->
    <CounterPanel />

    <div class="rounded-lg bg-white p-4 shadow-sm">
      <div class="flex items-center justify-between">
        <p class="text-sm text-gray-500">Axios API 示例（GET /users）</p>
        <button
          class="rounded bg-gray-800 px-3 py-1 text-sm text-white transition hover:bg-gray-900"
          @click="loadUsers"
        >
          重新加载
        </button>
      </div>
      <p v-if="loading" class="mt-2 text-sm text-gray-400">加载中…</p>
      <ul v-else class="mt-2 space-y-1 text-sm">
        <li v-for="u in users" :key="u.id" class="text-gray-700">
          {{ u.name }} — {{ u.email }}
        </li>
        <li v-if="!users.length" class="text-gray-400">
          无数据（未接真实后端，请求失败属正常）
        </li>
      </ul>
    </div>
  </section>
</template>
