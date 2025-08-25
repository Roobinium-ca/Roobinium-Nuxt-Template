export const useSeo = () => {
  // Nuxt composables are auto-imported
  const config = useRuntimeConfig()
  
  /**
   * Set SEO meta tags for a page
   */
  const setSeoMeta = (options: {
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
  }) => {
    const route = useRoute()
    
    // Get current page URL
    const currentUrl = options.url || `${config.public.siteUrl}${route.path}`
    
    // Get current page image
    const currentImage = options.image?.startsWith('http') 
      ? options.image 
      : `${config.public.siteUrl}${options.image || '/og-image.jpg'}`
    
    // Set up SEO meta tags
    useHead({
      title: options.title || config.public.siteName,
      meta: [
        // Basic SEO
        { name: 'description', content: options.description || config.public.siteDescription },
        { name: 'keywords', content: options.tags?.join(', ') || '' },
        { name: 'author', content: options.author || config.public.siteName },
        
        // Open Graph
        { property: 'og:title', content: options.title || config.public.siteName },
        { property: 'og:description', content: options.description || config.public.siteDescription },
        { property: 'og:image', content: currentImage },
        { property: 'og:url', content: currentUrl },
        { property: 'og:type', content: options.type || 'website' },
        { property: 'og:site_name', content: config.public.siteName },
        
        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: options.title || config.public.siteName },
        { name: 'twitter:description', content: options.description || config.public.siteDescription },
        { name: 'twitter:image', content: currentImage },
        
        // Article specific meta tags
        ...(options.type === 'article' ? [
          { property: 'article:published_time', content: options.publishedTime },
          { property: 'article:modified_time', content: options.modifiedTime },
          { property: 'article:section', content: options.section },
          ...(options.tags?.map(tag => ({ property: 'article:tag', content: tag })) || [])
        ] : []),
        
        // Additional meta tags
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow' },
        { rel: 'canonical', href: currentUrl }
      ],
      
      // Structured data for articles
      script: options.type === 'article' ? [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: options.title || config.public.siteName,
            description: options.description || config.public.siteDescription,
            image: currentImage,
            url: currentUrl,
            author: {
              '@type': 'Person',
              name: options.author || config.public.siteName
            },
            publisher: {
              '@type': 'Organization',
              name: config.public.siteName,
              logo: {
                '@type': 'ImageObject',
                url: `${config.public.siteUrl}/logo.png`
              }
            },
            datePublished: options.publishedTime,
            dateModified: options.modifiedTime,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': currentUrl
            }
          })
        }
      ] : []
    })
  }
  
  /**
   * Generate structured data for organization
   */
  const setOrganizationSchema = () => {
    useHead({
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: config.public.siteName,
            url: config.public.siteUrl,
            logo: `${config.public.siteUrl}/logo.png`,
            description: config.public.siteDescription,
            sameAs: [
              'https://twitter.com/roobinium',
              'https://github.com/roobinium',
              'https://linkedin.com/company/roobinium'
            ]
          })
        }
      ]
    })
  }
  
  /**
   * Generate structured data for breadcrumbs
   */
  const setBreadcrumbSchema = (breadcrumbs: Array<{ name: string; url: string }>) => {
    useHead({
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs.map((crumb, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: crumb.name,
              item: crumb.url
            }))
          })
        }
      ]
    })
  }
  
  return {
    setSeoMeta,
    setOrganizationSchema,
    setBreadcrumbSchema
  }
}
