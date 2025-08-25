<template>
  <!-- This component doesn't render anything visible -->
</template>

<script setup lang="ts">
interface SeoMetaProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  author?: string
  publishedTime?: string
  modifiedTime?: string
  section?: string
  tags?: string[]
}

const props = withDefaults(defineProps<SeoMetaProps>(), {
  title: 'Roobinium Nuxt Template',
  description: 'Modern Nuxt 4 starter template with Vite, SEO optimization and social sharing',
  image: '/og-image.jpg',
  type: 'website',
  tags: () => []
})

// Nuxt composables are auto-imported
const route = useRoute()
const config = useRuntimeConfig()

// Get current page URL
const currentUrl = computed(() => {
  return props.url || `${config.public.siteUrl}${route.path}`
})

// Get current page image
const currentImage = computed(() => {
  return props.image.startsWith('http') 
    ? props.image 
    : `${config.public.siteUrl}${props.image}`
})

// Set up SEO meta tags
useHead({
  title: props.title,
  meta: [
    // Basic SEO
    { name: 'description', content: props.description },
    { name: 'keywords', content: Array.isArray(props.tags) ? props.tags.join(', ') : '' },
    { name: 'author', content: props.author || config.public.siteName },
    
    // Open Graph
    { property: 'og:title', content: props.title },
    { property: 'og:description', content: props.description },
    { property: 'og:image', content: currentImage.value },
    { property: 'og:url', content: currentUrl.value },
    { property: 'og:type', content: props.type },
    { property: 'og:site_name', content: config.public.siteName },
    
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: props.title },
    { name: 'twitter:description', content: props.description },
    { name: 'twitter:image', content: currentImage.value },
    
    // Article specific meta tags
    ...(props.type === 'article' ? [
      { property: 'article:published_time', content: props.publishedTime },
      { property: 'article:modified_time', content: props.modifiedTime },
      { property: 'article:section', content: props.section },
      ...(Array.isArray(props.tags) ? props.tags.map(tag => ({ property: 'article:tag', content: tag })) : [])
    ] : []),
    
    // Additional meta tags
    { name: 'robots', content: 'index, follow' },
    { name: 'googlebot', content: 'index, follow' },
    { rel: 'canonical', href: currentUrl.value }
  ],
  
  // Structured data for articles
  script: props.type === 'article' ? [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: props.title,
        description: props.description,
        image: currentImage.value,
        url: currentUrl.value,
        author: {
          '@type': 'Person',
          name: props.author || config.public.siteName
        },
        publisher: {
          '@type': 'Organization',
          name: config.public.siteName,
          logo: {
            '@type': 'ImageObject',
            url: `${config.public.siteUrl}/logo.png`
          }
        },
        datePublished: props.publishedTime,
        dateModified: props.modifiedTime,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': currentUrl.value
        }
      })
    }
  ] : []
})
</script>
