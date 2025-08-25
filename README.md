# Roobinium Nuxt Template

A modern, production-ready Nuxt 4 starter template with Vite, SEO optimization, social sharing capabilities, and comprehensive SCSS support.

## 🚀 Features

- **Nuxt 4** - Latest version of the Vue.js framework
- **Vite** - Lightning-fast development and builds
- **TypeScript** - Full type safety and excellent IDE experience
- **Tailwind CSS** - Utility-first CSS framework
- **SCSS Support** - Advanced styling with variables, mixins, and organized structure
- **SEO Optimization** - Built-in meta tags, sitemap, robots.txt, and structured data
- **Social Sharing** - Ready-to-use components for all platforms
- **Pinia** - Modern state management
- **Responsive Design** - Mobile-first approach for all devices
- **Performance Optimized** - Fast loading and excellent Core Web Vitals

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/roobinium-nuxt-template.git

# Navigate to project directory
cd roobinium-nuxt-template

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🛠️ Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Generate static site
npm run generate

# TypeScript type checking
npm run typecheck

# Lint code
npm run lint

# Auto-fix linting errors
npm run lint:fix
```

## 🏗️ Project Architecture

```
├── assets/                 # Static assets
│   ├── css/               # Legacy CSS (deprecated)
│   └── scss/              # SCSS files
│       ├── base/          # Base styles
│       │   ├── _variables.scss
│       │   ├── _reset.scss
│       │   └── _typography.scss
│       ├── components/    # Component styles
│       │   ├── _buttons.scss
│       │   ├── _cards.scss
│       │   ├── _forms.scss
│       │   └── _animations.scss
│       ├── utilities/     # Utility styles
│       │   ├── _helpers.scss
│       │   └── _animations.scss
│       └── main.scss      # Main SCSS entry point
├── components/            # Vue components
│   ├── SeoMeta.vue       # SEO component
│   └── SocialSharing.vue # Social sharing component
├── composables/          # Composable functions
│   ├── useSeo.ts        # SEO utilities
│   └── useSocialSharing.ts # Social sharing utilities
├── layouts/              # Page layouts
│   └── default.vue      # Default layout
├── pages/               # Application pages
│   ├── index.vue        # Home page
│   ├── about.vue        # About page
│   └── blog/            # Blog section
├── stores/              # Pinia stores
│   └── app.ts          # Main store
├── public/              # Public files
├── nuxt.config.ts       # Nuxt configuration
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## 🎨 SCSS Architecture

This template includes a comprehensive SCSS architecture for better maintainability and scalability:

### SCSS Structure

```scss
// assets/scss/main.scss
@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';

// Import custom SCSS files
@import 'base/variables';
@import 'base/reset';
@import 'base/typography';

@import 'components/buttons';
@import 'components/cards';
@import 'components/forms';
@import 'components/animations';

@import 'utilities/helpers';
@import 'utilities/animations';
```

### SCSS Variables

The template includes a comprehensive set of SCSS variables for consistent theming:

```scss
// Color Variables
$primary-colors: (
  50: #eff6ff,
  100: #dbeafe,
  // ... more shades
  900: #1e3a8a
);

// Typography
$font-family-base: 'Inter', system-ui, -apple-system, sans-serif;
$font-sizes: (
  xs: 0.75rem,
  sm: 0.875rem,
  base: 1rem,
  // ... more sizes
);

// Spacing
$spacing: (
  xs: 0.25rem,
  sm: 0.5rem,
  md: 1rem,
  // ... more spacing
);

// Breakpoints
$breakpoints: (
  sm: 640px,
  md: 768px,
  lg: 1024px,
  xl: 1280px,
  '2xl': 1536px
);
```

### Component Styles

Organized component styles with variants and modifiers:

```scss
// Button component with variants
.btn {
  @apply inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2;
  
  &.btn-primary {
    @apply bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500;
  }
  
  &.btn-secondary {
    @apply bg-secondary-100 text-secondary-900 hover:bg-secondary-200 focus:ring-secondary-500;
  }
  
  &.btn-lg {
    @apply px-6 py-3 text-base;
  }
}
```

### Animation System

Comprehensive animation system with keyframes and utility classes:

```scss
// Keyframe animations
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// Animation utility classes
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

.animate-delay-200 {
  animation-delay: 200ms;
}
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
# Your site URL
SITE_URL=https://your-domain.com

# Other environment variables
NODE_ENV=development
```

### SEO Configuration

SEO settings are configured in `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Roobinium Nuxt Template',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          key: 'description', 
          name: 'description', 
          content: 'Modern Nuxt 4 starter template' 
        }
      ]
    }
  }
})
```

## 📱 Component Usage

### SEO Meta Component

```vue
<template>
  <div>
    <SeoMeta 
      title="Page Title"
      description="Page description"
      image="/path/to/image.jpg"
      type="article"
      author="Author Name"
      :tags="['tag1', 'tag2']"
    />
    <!-- Page content -->
  </div>
</template>
```

### Social Sharing Component

```vue
<template>
  <div>
    <!-- Page content -->
    <SocialSharing />
  </div>
</template>
```

### Using Composables

```vue
<script setup lang="ts">
// SEO composable
const { setSeoMeta } = useSeo()

// Social sharing composable
const { shareOnFacebook, shareOnTwitter, copyLink } = useSocialSharing()

// App store
const appStore = useAppStore()

// Set SEO meta tags
setSeoMeta({
  title: 'My Page',
  description: 'My page description',
  type: 'article'
})

// Share on Facebook
const handleShare = () => {
  shareOnFacebook()
}
</script>
```

## 🎨 Customization

### Color Scheme

Modify colors in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          // ... other shades
          900: '#1e3a8a',
        }
      }
    }
  }
}
```

### SCSS Customization

Add custom styles in `assets/scss/main.scss`:

```scss
// Custom component styles
@layer components {
  .custom-button {
    @apply px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600;
  }
}

// Custom utilities
@layer utilities {
  .custom-gradient {
    @apply bg-gradient-to-r from-purple-500 to-pink-500;
  }
}
```

### Component Styling

Use the organized SCSS structure for component styling:

```scss
// assets/scss/components/_custom.scss
.custom-component {
  @apply bg-white rounded-lg shadow-md p-6;
  
  &__header {
    @apply text-xl font-bold text-gray-900 mb-4;
  }
  
  &__body {
    @apply text-gray-600;
  }
  
  &--variant {
    @apply bg-primary-50 border-primary-200;
  }
}
```

## 📊 SEO Features

- Automatic sitemap.xml generation
- Robots.txt configuration
- Open Graph meta tags
- Twitter Card meta tags
- Structured data (JSON-LD)
- Canonical URLs
- Meta description and keywords
- Article-specific meta tags

## 🔗 Social Sharing

Supported platforms:
- Facebook
- Twitter/X
- LinkedIn
- WhatsApp
- Telegram
- Reddit
- Email
- Copy link functionality

## 🚀 Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run generate

# Upload .output/public folder to Netlify
```

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Development

### Adding New SCSS Files

1. Create your SCSS file in the appropriate directory:
   - `assets/scss/base/` for base styles
   - `assets/scss/components/` for component styles
   - `assets/scss/utilities/` for utility styles

2. Import it in `assets/scss/main.scss`:

```scss
// Import your new file
@import 'components/your-component';
```

### SCSS Best Practices

- Use variables for consistent theming
- Organize styles by component
- Use Tailwind's `@apply` directive for utility classes
- Keep specificity low with proper nesting
- Use mixins for reusable patterns

### TypeScript Integration

The template includes full TypeScript support:

```typescript
// Type-safe component props
interface ComponentProps {
  title: string
  description?: string
  variant?: 'primary' | 'secondary'
}

// Type-safe composables
const { setSeoMeta } = useSeo()
setSeoMeta({
  title: 'My Page',
  description: 'Description',
  type: 'article' // TypeScript will validate this
})
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have questions or need help:

- Create an [Issue](https://github.com/your-repo/roobinium-nuxt-template/issues)
- Email: support@roobinium.com
- Join our [Discord](https://discord.gg/roobinium)

## 🙏 Acknowledgments

- [Nuxt Team](https://nuxt.com) for the amazing framework
- [Vue.js Team](https://vuejs.org) for Vue.js
- [Tailwind CSS](https://tailwindcss.com) for the CSS framework
- [Vite](https://vitejs.dev) for the fast build tool
- [Sass](https://sass-lang.com) for the CSS preprocessor

---

Made with ❤️ by the Roobinium Team
