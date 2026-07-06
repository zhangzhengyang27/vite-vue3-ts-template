import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

// 示例 store：演示 Pinia setup 语法（与 big-screen / 3D地球 项目一致）
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})
