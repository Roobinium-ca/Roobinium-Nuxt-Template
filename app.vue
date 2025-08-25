<template>
  <div id="app">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// Global app setup
useHead({
  title: 'Roobinium Nuxt Template',
  meta: [
    { name: 'description', content: 'Modern Nuxt 4 starter template with Vite, SEO optimization and social sharing' }
  ]
})
</script>

<style>
html, body {
  @apply antialiased;
}

#app {
  @apply min-h-screen bg-gray-50;
}
</style>
