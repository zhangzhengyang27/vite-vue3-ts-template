<script setup lang="ts">
// 用户自定义的 store 需显式 import（auto-import 仅覆盖 vue/vue-router/pinia 库内置 API）
// storeToRefs 等 pinia 内置 API 由 unplugin-auto-import 自动引入，无需手动 import
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
const { count, doubleCount } = storeToRefs(counter)
</script>

<template>
  <div class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
    <p class="text-sm text-gray-500">Pinia store 示例（auto-import 生效）</p>
    <p class="mt-2 text-2xl font-bold text-emerald-600">{{ count }}</p>
    <p class="text-xs text-gray-400">double: {{ doubleCount }}</p>
    <button
      class="mt-3 rounded bg-emerald-600 px-3 py-1 text-sm text-white transition hover:bg-emerald-700"
      @click="counter.increment()"
    >
      +1
    </button>
  </div>
</template>
