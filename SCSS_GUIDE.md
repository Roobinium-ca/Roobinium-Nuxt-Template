# SCSS Guide for Roobinium Nuxt Template

This guide explains the SCSS architecture and how to use it effectively in the Roobinium Nuxt Template.

## 📁 SCSS Structure

```
assets/scss/
├── main.scss              # Main entry point
├── base/                  # Base styles
│   ├── _variables.scss    # SCSS variables
│   ├── _reset.scss        # CSS reset
│   └── _typography.scss   # Typography styles
├── components/            # Component styles
│   ├── _buttons.scss      # Button components
│   ├── _cards.scss        # Card components
│   ├── _forms.scss        # Form components
│   └── _animations.scss   # Animation components
└── utilities/             # Utility styles
    ├── _helpers.scss      # Helper utilities
    └── _animations.scss   # Animation utilities
```

## 🎨 SCSS Variables

### Color Variables

```scss
// Primary colors
$primary-colors: (
  50: #eff6ff,
  100: #dbeafe,
  200: #bfdbfe,
  300: #93c5fd,
  400: #60a5fa,
  500: #3b82f6,
  600: #2563eb,
  700: #1d4ed8,
  800: #1e40af,
  900: #1e3a8a
);

// Secondary colors
$secondary-colors: (
  50: #f8fafc,
  100: #f1f5f9,
  // ... more shades
);

// Gray colors
$gray-colors: (
  50: #f9fafb,
  100: #f3f4f6,
  // ... more shades
);
```

### Typography Variables

```scss
// Font families
$font-family-base: 'Inter', system-ui, -apple-system, sans-serif;
$font-family-heading: $font-family-base;

// Font sizes
$font-sizes: (
  xs: 0.75rem,
  sm: 0.875rem,
  base: 1rem,
  lg: 1.125rem,
  xl: 1.25rem,
  '2xl': 1.5rem,
  '3xl': 1.875rem,
  '4xl': 2.25rem,
  '5xl': 3rem,
  '6xl': 3.75rem
);

// Font weights
$font-weights: (
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700
);
```

### Spacing Variables

```scss
$spacing: (
  xs: 0.25rem,
  sm: 0.5rem,
  md: 1rem,
  lg: 1.5rem,
  xl: 2rem,
  '2xl': 3rem,
  '3xl': 4rem
);
```

### Breakpoint Variables

```scss
$breakpoints: (
  sm: 640px,
  md: 768px,
  lg: 1024px,
  xl: 1280px,
  '2xl': 1536px
);
```

## 🧩 Component Styles

### Button Components

```scss
.btn {
  @apply inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2;
  
  // Button sizes
  &.btn-sm {
    @apply px-3 py-1.5 text-xs;
  }
  
  &.btn-lg {
    @apply px-6 py-3 text-base;
  }
  
  // Button variants
  &.btn-primary {
    @apply bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500;
  }
  
  &.btn-secondary {
    @apply bg-secondary-100 text-secondary-900 hover:bg-secondary-200 focus:ring-secondary-500;
  }
  
  &.btn-outline {
    @apply border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-primary-500;
  }
  
  &.btn-ghost {
    @apply border-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500;
  }
  
  &.btn-danger {
    @apply bg-red-600 text-white hover:bg-red-700 focus:ring-red-500;
  }
  
  &.btn-success {
    @apply bg-green-600 text-white hover:bg-green-700 focus:ring-green-500;
  }
}
```

### Card Components

```scss
.card {
  @apply bg-white rounded-lg shadow-sm border border-gray-200 p-6;
  transition: all map-get($transitions, normal);
  
  // Card variants
  &.card-hover {
    @apply hover:shadow-lg hover:border-gray-300 cursor-pointer;
    transform: translateY(0);
    
    &:hover {
      transform: translateY(-2px);
    }
  }
  
  &.card-elevated {
    @apply shadow-lg border-gray-300;
  }
  
  &.card-flat {
    @apply shadow-none border-gray-100;
  }
  
  // Card sizes
  &.card-sm {
    @apply p-4;
  }
  
  &.card-lg {
    @apply p-8;
  }
  
  // Card with accent
  &.card-accent {
    @apply border-l-4 border-primary-500;
  }
  
  &.card-accent-success {
    @apply border-l-4 border-green-500;
  }
  
  &.card-accent-warning {
    @apply border-l-4 border-yellow-500;
  }
  
  &.card-accent-danger {
    @apply border-l-4 border-red-500;
  }
}
```

### Form Components

```scss
.form-group {
  @apply mb-4;
  
  label {
    @apply block text-sm font-medium text-gray-700 mb-2;
    
    &.required::after {
      content: '*';
      @apply text-red-500 ml-1;
    }
  }
  
  .form-help {
    @apply text-sm text-gray-500 mt-1;
  }
  
  .form-error {
    @apply text-sm text-red-600 mt-1;
  }
}

.input {
  @apply block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200;
  
  // Input states
  &.input-error {
    @apply border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500;
  }
  
  &.input-success {
    @apply border-green-300 text-green-900 placeholder-green-300 focus:ring-green-500 focus:border-green-500;
  }
  
  &.input-warning {
    @apply border-yellow-300 text-yellow-900 placeholder-yellow-300 focus:ring-yellow-500 focus:border-yellow-500;
  }
}
```

## 🎭 Animation System

### Keyframe Animations

```scss
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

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

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes bounce-in {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
```

### Animation Classes

```scss
// Basic animations
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

.animate-slide-up {
  animation: slideUp 0.3s ease-out;
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out;
}

.animate-bounce-in {
  animation: bounce-in 0.6s ease-out;
}

// Animation delays
.animate-delay-100 {
  animation-delay: 100ms;
}

.animate-delay-200 {
  animation-delay: 200ms;
}

.animate-delay-300 {
  animation-delay: 300ms;
}

// Animation durations
.animate-duration-75 {
  animation-duration: 75ms;
}

.animate-duration-100 {
  animation-duration: 100ms;
}

.animate-duration-300 {
  animation-duration: 300ms;
}

// Animation timing functions
.animate-ease-linear {
  animation-timing-function: linear;
}

.animate-ease-in {
  animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
}

.animate-ease-out {
  animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
}

.animate-ease-in-out {
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 🛠️ Utility Classes

### Layout Utilities

```scss
// Container utilities
.container-fluid {
  @apply w-full px-4 mx-auto;
  max-width: 100%;
}

.container-sm {
  @apply w-full px-4 mx-auto;
  max-width: 640px;
}

.container-md {
  @apply w-full px-4 mx-auto;
  max-width: 768px;
}

.container-lg {
  @apply w-full px-4 mx-auto;
  max-width: 1024px;
}

.container-xl {
  @apply w-full px-4 mx-auto;
  max-width: 1280px;
}

.container-2xl {
  @apply w-full px-4 mx-auto;
  max-width: 1536px;
}

// Aspect ratio utilities
.aspect-square {
  aspect-ratio: 1 / 1;
}

.aspect-video {
  aspect-ratio: 16 / 9;
}

.aspect-photo {
  aspect-ratio: 4 / 3;
}

// Position utilities
.center-absolute {
  @apply absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2;
}

.center-fixed {
  @apply fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2;
}
```

### Text Utilities

```scss
.text-gradient {
  @apply bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent;
}

.text-truncate {
  @apply overflow-hidden text-ellipsis whitespace-nowrap;
}

.text-break {
  word-break: break-word;
  overflow-wrap: break-word;
}
```

### Grid Utilities

```scss
.grid-auto-fit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.grid-auto-fill {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.masonry {
  columns: 1;
  column-gap: 1rem;
  
  @media (min-width: 640px) {
    columns: 2;
  }
  
  @media (min-width: 1024px) {
    columns: 3;
  }
  
  @media (min-width: 1280px) {
    columns: 4;
  }
  
  > * {
    break-inside: avoid;
    margin-bottom: 1rem;
  }
}
```

## 📝 Best Practices

### 1. Use Variables for Consistency

```scss
// Good
.custom-component {
  padding: map-get($spacing, lg);
  font-size: map-get($font-sizes, lg);
  color: map-get($primary-colors, 600);
}

// Bad
.custom-component {
  padding: 1.5rem;
  font-size: 1.125rem;
  color: #2563eb;
}
```

### 2. Organize Styles by Component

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

### 3. Use Tailwind's @apply Directive

```scss
// Good
.custom-button {
  @apply px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-200;
}

// Bad
.custom-button {
  padding: 1rem 1.5rem;
  background-color: #3b82f6;
  color: white;
  border-radius: 0.375rem;
  
  &:hover {
    background-color: #2563eb;
  }
  
  transition: color 200ms;
}
```

### 4. Keep Specificity Low

```scss
// Good - low specificity
.btn {
  @apply bg-blue-500;
  
  &.btn-primary {
    @apply bg-primary-600;
  }
}

// Bad - high specificity
body .container .card .btn.btn-primary {
  background-color: #2563eb;
}
```

### 5. Use Mixins for Reusable Patterns

```scss
// Create a mixin for common patterns
@mixin button-variant($bg-color, $text-color, $hover-bg) {
  @apply bg-#{$bg-color} text-#{$text-color} hover:bg-#{$hover-bg};
}

// Use the mixin
.btn-primary {
  @include button-variant('primary-600', 'white', 'primary-700');
}

.btn-secondary {
  @include button-variant('secondary-100', 'secondary-900', 'secondary-200');
}
```

## 🔧 Adding New SCSS Files

### 1. Create the File

Create your SCSS file in the appropriate directory:

```bash
# For base styles
touch assets/scss/base/_your-file.scss

# For component styles
touch assets/scss/components/_your-component.scss

# For utility styles
touch assets/scss/utilities/_your-utilities.scss
```

### 2. Import in main.scss

Add the import to `assets/scss/main.scss`:

```scss
// Import your new file
@import 'components/your-component';
```

### 3. Use in Components

```vue
<template>
  <div class="your-component">
    <h2 class="your-component__title">Title</h2>
    <p class="your-component__body">Content</p>
  </div>
</template>

<style lang="scss" scoped>
.your-component {
  @apply bg-white rounded-lg p-6;
  
  &__title {
    @apply text-xl font-bold text-gray-900 mb-4;
  }
  
  &__body {
    @apply text-gray-600;
  }
}
</style>
```

## 🎯 Common Patterns

### BEM Methodology

```scss
.card {
  @apply bg-white rounded-lg shadow-md p-6;
  
  // Element
  &__header {
    @apply border-b border-gray-200 pb-4 mb-4;
  }
  
  &__title {
    @apply text-xl font-semibold text-gray-900 mb-2;
  }
  
  &__body {
    @apply text-gray-600;
  }
  
  &__footer {
    @apply border-t border-gray-200 pt-4 mt-4;
  }
  
  // Modifier
  &--elevated {
    @apply shadow-lg border-gray-300;
  }
  
  &--flat {
    @apply shadow-none border-gray-100;
  }
}
```

### Responsive Design

```scss
.responsive-component {
  @apply p-4 text-sm;
  
  @media (min-width: map-get($breakpoints, sm)) {
    @apply p-6 text-base;
  }
  
  @media (min-width: map-get($breakpoints, md)) {
    @apply p-8 text-lg;
  }
  
  @media (min-width: map-get($breakpoints, lg)) {
    @apply p-10 text-xl;
  }
}
```

### Dark Mode Support

```scss
.component {
  @apply bg-white text-gray-900;
  
  @media (prefers-color-scheme: dark) {
    @apply bg-gray-900 text-gray-100;
  }
  
  // Or with Tailwind's dark mode
  @apply bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100;
}
```

## 🚀 Performance Tips

### 1. Minimize Nesting

```scss
// Good - shallow nesting
.card {
  @apply bg-white rounded-lg p-6;
}

.card__title {
  @apply text-xl font-bold text-gray-900;
}

// Bad - deep nesting
.card {
  .card__header {
    .card__title {
      .card__title-text {
        color: #111827;
      }
    }
  }
}
```

### 2. Use CSS Custom Properties

```scss
:root {
  --primary-color: #{map-get($primary-colors, 600)};
  --secondary-color: #{map-get($secondary-colors, 600)};
}

.component {
  color: var(--primary-color);
  background-color: var(--secondary-color);
}
```

### 3. Optimize Animations

```scss
// Good - use transform and opacity
.animate-element {
  transform: translateY(20px);
  opacity: 0;
  transition: transform 0.3s ease-out, opacity 0.3s ease-out;
  
  &.animate-in {
    transform: translateY(0);
    opacity: 1;
  }
}

// Bad - animate layout properties
.animate-element {
  margin-top: 20px;
  transition: margin-top 0.3s ease-out;
  
  &.animate-in {
    margin-top: 0;
  }
}
```

This SCSS guide provides a comprehensive overview of the styling architecture in the Roobinium Nuxt Template. Use these patterns and best practices to maintain clean, scalable, and performant styles.
