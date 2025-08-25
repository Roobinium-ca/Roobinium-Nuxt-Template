<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <NuxtLink to="/" class="flex-shrink-0 flex items-center">
              <h1 class="text-xl font-bold text-gradient">Roobinium</h1>
            </NuxtLink>
          </div>
          
          <div class="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-8">
            <NuxtLink 
              to="/" 
              class="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors"
              active-class="text-primary-600"
            >
              Home
            </NuxtLink>
            <NuxtLink 
              to="/about" 
              class="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors"
              active-class="text-primary-600"
            >
              About
            </NuxtLink>
            <NuxtLink 
              to="/blog" 
              class="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors"
              active-class="text-primary-600"
            >
              Blog
            </NuxtLink>
          </div>
          
          <!-- Mobile menu button -->
          <div class="sm:hidden flex items-center">
            <button 
              @click="mobileMenuOpen.value = !mobileMenuOpen.value"
              class="text-gray-400 hover:text-gray-500 focus:outline-none focus:text-gray-500"
            >
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        
        <!-- Mobile menu -->
        <div v-if="mobileMenuOpen" class="sm:hidden">
          <div class="pt-2 pb-3 space-y-1">
            <NuxtLink 
              to="/" 
              class="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary-600"
              active-class="text-primary-600"
              @click="mobileMenuOpen.value = false"
            >
              Home
            </NuxtLink>
            <NuxtLink 
              to="/about" 
              class="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary-600"
              active-class="text-primary-600"
              @click="mobileMenuOpen.value = false"
            >
              About
            </NuxtLink>
            <NuxtLink 
              to="/blog" 
              class="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary-600"
              active-class="text-primary-600"
              @click="mobileMenuOpen.value = false"
            >
              Blog
            </NuxtLink>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200">
      <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="col-span-1 md:col-span-2">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Roobinium Nuxt Template</h3>
            <p class="text-gray-600 mb-4">
              Modern Nuxt 4 starter template with Vite, SEO optimization and social sharing capabilities.
            </p>
            <SocialSharing />
          </div>
          
          <div>
            <h4 class="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Navigation</h4>
            <ul class="space-y-2">
              <li><NuxtLink to="/" class="text-gray-600 hover:text-primary-600">Home</NuxtLink></li>
              <li><NuxtLink to="/about" class="text-gray-600 hover:text-primary-600">About</NuxtLink></li>
              <li><NuxtLink to="/blog" class="text-gray-600 hover:text-primary-600">Blog</NuxtLink></li>
            </ul>
          </div>
          
          <div>
            <h4 class="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Resources</h4>
            <ul class="space-y-2">
              <li><a href="https://nuxt.com" target="_blank" rel="noopener" class="text-gray-600 hover:text-primary-600">Nuxt Documentation</a></li>
              <li><a href="https://tailwindcss.com" target="_blank" rel="noopener" class="text-gray-600 hover:text-primary-600">Tailwind CSS</a></li>
              <li><a href="https://vitejs.dev" target="_blank" rel="noopener" class="text-gray-600 hover:text-primary-600">Vite</a></li>
            </ul>
          </div>
        </div>
        
        <div class="mt-8 pt-8 border-t border-gray-200">
          <p class="text-center text-gray-400 text-sm">
            © {{ new Date().getFullYear() }} Roobinium Nuxt Template. Built with ❤️ using Nuxt 4 and Vite.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)

// SEO meta tags
useHead({
  titleTemplate: '%s - Roobinium Nuxt Template',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'format-detection', content: 'telephone=no' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' }
  ]
})
</script>
