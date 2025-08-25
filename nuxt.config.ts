// https://nuxt.com/docs/api/configuration/nuxt-config
// defineNuxtConfig is auto-imported by Nuxt
import { defineNuxtConfig } from 'nuxt/config'
export default defineNuxtConfig({
  // Enable Vite as bundler
  builder: 'vite',
  
  // Development tools
  devtools: { enabled: true },
  
  // TypeScript
  typescript: {
    strict: true,
    typeCheck: true
  },
  
  // CSS Framework
  css: ['~/assets/scss/main.scss'],
  
  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap'
  ],
  
  // SEO Configuration
  app: {
    head: {
      title: 'Roobinium Nuxt Template',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          key: 'description', 
          name: 'description', 
          content: 'Modern Nuxt 4 starter template with Vite, SEO optimization and social sharing' 
        },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  
  // Runtime config for environment variables
  runtimeConfig: {
    public: {
      siteUrl: process.env.SITE_URL || 'https://example.com',
      siteName: 'Roobinium Nuxt Template',
      siteDescription: 'Modern Nuxt 4 starter template with Vite, SEO optimization and social sharing'
    }
  },
  
  // Vite configuration
  vite: {
    optimizeDeps: {
      include: ['vue', 'vue-router']
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['vue', 'vue-router'],
            utils: ['pinia']
          }
        }
      }
    }
  },
  
  // Nitro configuration
  nitro: {
    compressPublicAssets: true,
    minify: true
  }
})
