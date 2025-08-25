export const useSocialSharing = () => {
  // Nuxt composables are auto-imported
  const route = useRoute()
  const config = useRuntimeConfig()
  
  /**
   * Get current page URL
   */
  const getCurrentUrl = () => {
    return `${config.public.siteUrl}${route.path}`
  }
  
  /**
   * Get current page title
   */
  const getCurrentTitle = () => {
    return document.title || config.public.siteName
  }
  
  /**
   * Get current page description
   */
  const getCurrentDescription = () => {
    const metaDescription = document.querySelector('meta[name="description"]')
    return metaDescription?.getAttribute('content') || config.public.siteDescription
  }
  
  /**
   * Share on Facebook
   */
  const shareOnFacebook = (customUrl?: string, customTitle?: string) => {
    const url = customUrl || getCurrentUrl()
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }
  
  /**
   * Share on Twitter/X
   */
  const shareOnTwitter = (customUrl?: string, customTitle?: string, customDescription?: string) => {
    const url = customUrl || getCurrentUrl()
    const title = customTitle || getCurrentTitle()
    const description = customDescription || getCurrentDescription()
    const text = `${title} - ${description}`
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }
  
  /**
   * Share on LinkedIn
   */
  const shareOnLinkedIn = (customUrl?: string) => {
    const url = customUrl || getCurrentUrl()
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }
  
  /**
   * Share on WhatsApp
   */
  const shareOnWhatsApp = (customUrl?: string, customTitle?: string, customDescription?: string) => {
    const url = customUrl || getCurrentUrl()
    const title = customTitle || getCurrentTitle()
    const description = customDescription || getCurrentDescription()
    const text = `${title} - ${description}`
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }
  
  /**
   * Share on Telegram
   */
  const shareOnTelegram = (customUrl?: string, customTitle?: string, customDescription?: string) => {
    const url = customUrl || getCurrentUrl()
    const title = customTitle || getCurrentTitle()
    const description = customDescription || getCurrentDescription()
    const text = `${title} - ${description}`
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }
  
  /**
   * Share on Reddit
   */
  const shareOnReddit = (customUrl?: string, customTitle?: string) => {
    const url = customUrl || getCurrentUrl()
    const title = customTitle || getCurrentTitle()
    const shareUrl = `https://reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`
    window.open(shareUrl, '_blank', 'width=600,height=400')
  }
  
  /**
   * Share via Email
   */
  const shareViaEmail = (customUrl?: string, customTitle?: string, customDescription?: string) => {
    const url = customUrl || getCurrentUrl()
    const title = customTitle || getCurrentTitle()
    const description = customDescription || getCurrentDescription()
    const subject = `Check out: ${title}`
    const body = `${description}\n\nRead more at: ${url}`
    const shareUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = shareUrl
  }
  
  /**
   * Copy link to clipboard
   */
  const copyLink = async (customUrl?: string): Promise<boolean> => {
    const url = customUrl || getCurrentUrl()
    
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url)
        return true
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = url
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        textArea.style.top = '-999999px'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        
        try {
          document.execCommand('copy')
          textArea.remove()
          return true
        } catch (err) {
          textArea.remove()
          return false
        }
      }
    } catch (err) {
      return false
    }
  }
  
  /**
   * Share on all platforms
   */
  const shareOnAll = (customUrl?: string, customTitle?: string, customDescription?: string) => {
    const url = customUrl || getCurrentUrl()
    const title = customTitle || getCurrentTitle()
    const description = customDescription || getCurrentDescription()
    
    // Try to use native sharing if available
    if (navigator.share) {
      navigator.share({
        title,
        text: description,
        url
      }).catch(() => {
        // Fallback to manual sharing
        shareOnTwitter(url, title, description)
      })
    } else {
      // Fallback to Twitter
      shareOnTwitter(url, title, description)
    }
  }
  
  return {
    getCurrentUrl,
    getCurrentTitle,
    getCurrentDescription,
    shareOnFacebook,
    shareOnTwitter,
    shareOnLinkedIn,
    shareOnWhatsApp,
    shareOnTelegram,
    shareOnReddit,
    shareViaEmail,
    copyLink,
    shareOnAll
  }
}
