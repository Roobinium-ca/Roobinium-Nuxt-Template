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

export {}
