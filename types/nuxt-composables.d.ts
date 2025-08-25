// Nuxt composables types
declare module '#app' {
  interface NuxtApp {
    $route: any
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $route: any
  }
}

// Global composables and functions
declare global {
  // Nuxt composables
  function useRoute(): any
  function useRuntimeConfig(): any
  function useHead(options: any): void
  function definePageMeta(options: any): void
  function defineNuxtConfig(config: any): any
  
  // Vue composables
  function ref<T>(value: T): { value: T }
  function computed<T>(fn: () => T): { readonly value: T }
  
  // Process types for Nuxt
  namespace NodeJS {
    interface Process {
      client?: boolean
      server?: boolean
    }
  }
}

export {}
