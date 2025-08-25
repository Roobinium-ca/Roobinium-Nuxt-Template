<template>
  <div>
    <!-- SEO Meta Component -->
    <SeoMeta 
      title="Blog - Roobinium Nuxt Template"
      description="Read our latest articles about web development, Nuxt, Vue, and modern web technologies."
      image="/blog-image.jpg"
      type="website"
      :tags="['Blog', 'Web Development', 'Nuxt', 'Vue']"
    />

    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Our 
            <span class="text-gradient">Blog</span>
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover insights, tutorials, and best practices for modern web development
          </p>
        </div>
      </div>
    </section>

    <!-- Blog Posts Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Featured Post -->
        <div class="mb-16">
          <h2 class="text-2xl font-bold text-gray-900 mb-8">Featured Article</h2>
          <div class="card hover:shadow-lg transition-shadow duration-300">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div class="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <img 
                  src="" 
                  alt="Getting Started with Nuxt 4" 
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="flex flex-col justify-center">
                <div class="flex items-center text-sm text-gray-500 mb-4">
                  <span>January 15, 2024</span>
                  <span class="mx-2">•</span>
                  <span>5 min read</span>
                  <span class="mx-2">•</span>
                  <span class="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs">
                    Featured
                  </span>
                </div>
                <h3 class="text-2xl font-bold text-gray-900 mb-4">
                  Getting Started with Nuxt 4: A Complete Guide
                </h3>
                <p class="text-gray-600 mb-6">
                  Learn how to build modern web applications with Nuxt 4, the latest version of the 
                  Vue.js framework. This comprehensive guide covers everything from setup to deployment.
                </p>
                <div class="flex items-center justify-between">
                  <NuxtLink 
                    to="/blog/getting-started-with-nuxt-4" 
                    class="btn-primary"
                  >
                    Read More
                  </NuxtLink>
                  <SocialSharing />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- All Posts -->
        <div>
          <h2 class="text-2xl font-bold text-gray-900 mb-8">Latest Articles</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <article 
              v-for="(post, index) in blogPosts" 
              :key="post.slug"
              class="card hover:shadow-lg transition-shadow duration-300"
            >
              <div class="aspect-video bg-gray-200 rounded-lg overflow-hidden mb-4">
                <img 
                  :src="post.image" 
                  :alt="post.title" 
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="flex items-center text-sm text-gray-500 mb-3">
                <span>{{ post.date }}</span>
                <span class="mx-2">•</span>
                <span>{{ post.readTime }}</span>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">
                {{ post.title }}
              </h3>
              <p class="text-gray-600 mb-4">
                {{ post.excerpt }}
              </p>
              <div class="flex items-center justify-between">
                <NuxtLink 
                  :to="`/blog/${post.slug}`" 
                  class="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Read More →
                </NuxtLink>
                <div class="flex space-x-2">
                  <span 
                    v-for="tag in post.tags" 
                    :key="tag"
                    class="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Newsletter Signup -->
        <div class="mt-20 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-8 text-center">
          <h3 class="text-2xl font-bold text-white mb-4">
            Stay Updated
          </h3>
          <p class="text-primary-100 mb-6 max-w-2xl mx-auto">
            Get the latest articles and tutorials delivered to your inbox. No spam, unsubscribe at any time.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              class="input flex-1"
            />
            <button class="btn bg-white text-primary-600 hover:bg-gray-100">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Define blog post type
interface BlogPost {
  slug: string
  title: string
  excerpt: string
  image: string
  date: string
  readTime: string
  tags: string[]
}

// Sample blog posts data
const blogPosts = ref<BlogPost[]>([
  {
    slug: 'optimizing-performance-with-vite',
    title: 'Optimizing Performance with Vite',
    excerpt: 'Learn how to optimize your Nuxt application performance using Vite\'s advanced features and best practices.',
    image: '/blog/vite-performance.jpg',
    date: 'January 10, 2024',
    readTime: '4 min read',
    tags: ['Performance', 'Vite', 'Optimization']
  },
  {
    slug: 'seo-best-practices-for-nuxt',
    title: 'SEO Best Practices for Nuxt Applications',
    excerpt: 'Discover the essential SEO techniques and strategies to improve your Nuxt application\'s search engine rankings.',
    image: '/blog/seo-best-practices.jpg',
    date: 'January 8, 2024',
    readTime: '6 min read',
    tags: ['SEO', 'Best Practices', 'Nuxt']
  },
  {
    slug: 'building-reusable-components',
    title: 'Building Reusable Components in Vue 3',
    excerpt: 'Master the art of creating reusable and maintainable components in Vue 3 with Composition API.',
    image: '/blog/vue-components.jpg',
    date: 'January 5, 2024',
    readTime: '7 min read',
    tags: ['Vue 3', 'Components', 'Composition API']
  },
  {
    slug: 'tailwind-css-tips-and-tricks',
    title: 'Tailwind CSS Tips and Tricks',
    excerpt: 'Unlock the full potential of Tailwind CSS with these advanced techniques and productivity tips.',
    image: '/blog/tailwind-tips.jpg',
    date: 'January 3, 2024',
    readTime: '5 min read',
    tags: ['Tailwind CSS', 'CSS', 'Design']
  },
  {
    slug: 'typescript-in-nuxt-applications',
    title: 'TypeScript in Nuxt Applications',
    excerpt: 'Learn how to leverage TypeScript in your Nuxt applications for better type safety and developer experience.',
    image: '/blog/typescript-nuxt.jpg',
    date: 'January 1, 2024',
    readTime: '8 min read',
    tags: ['TypeScript', 'Nuxt', 'Type Safety']
  },
  {
    slug: 'social-sharing-implementation',
    title: 'Implementing Social Sharing in Nuxt',
    excerpt: 'A comprehensive guide to implementing social sharing functionality in your Nuxt applications.',
    image: '/blog/social-sharing.jpg',
    date: 'December 28, 2023',
    readTime: '6 min read',
    tags: ['Social Media', 'Sharing', 'Nuxt']
  }
])

// Page specific setup
definePageMeta({
  title: 'Blog',
  description: 'Read our latest articles about web development, Nuxt, Vue, and modern web technologies'
})
</script>
