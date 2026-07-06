<script setup lang="ts">
// RouterLink / RouterView 由 unplugin-auto-import 自动引入（vue-router preset），无需手动 import
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="border-b border-gray-200 bg-white">
      <nav class="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
        <span class="font-bold text-emerald-600">vite-vue3-ts</span>
        <RouterLink to="/" class="text-sm text-gray-600 hover:text-emerald-600">
          Home
        </RouterLink>
        <RouterLink
          to="/about"
          class="text-sm text-gray-600 hover:text-emerald-600"
        >
          About
        </RouterLink>
      </nav>
    </header>

    <main class="mx-auto max-w-5xl px-4 py-8">
      <RouterView />
    </main>
  </div>
</template>
