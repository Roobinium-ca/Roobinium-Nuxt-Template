<template>
    <div>
        <!-- SEO Meta Component -->
        <SeoMeta title="About Roobinium Nuxt Template"
            description="Learn more about the Roobinium Nuxt Template - a modern, fast, and SEO-optimized starter template for building web applications."
            image="/about-image.jpg" type="article" author="Roobinium Team" publishedTime="2024-01-01T00:00:00Z"
            modifiedTime="2024-01-01T00:00:00Z" section="About" :tags="['Nuxt', 'Vue', 'Template', 'About']" />

        <!-- Hero Section -->
        <section class="relative bg-gradient-to-br from-secondary-50 to-secondary-100 py-20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        About
                        <span class="text-gradient">Roobinium</span>
                    </h1>
                    <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        A modern, production-ready Nuxt 4 starter template designed to help developers
                        build fast, SEO-optimized web applications with ease.
                    </p>
                </div>
            </div>
        </section>

        <!-- Content Section -->
        <section class="py-20 bg-white">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="prose prose-lg max-w-none">
                    <h2>Our Mission</h2>
                    <p>
                        We believe that building modern web applications should be fast, efficient, and enjoyable.
                        That's why we created the Roobinium Nuxt Template - to provide developers with a solid
                        foundation that includes all the essential features needed for production applications.
                    </p>

                    <h2>What Makes This Template Special?</h2>

                    <h3>🚀 Performance First</h3>
                    <p>
                        Built with Vite for lightning-fast development and builds. Every component and feature
                        is optimized for performance, ensuring your application loads quickly and provides an
                        excellent user experience.
                    </p>

                    <h3>🔍 SEO Optimized</h3>
                    <p>
                        Search engine optimization is built into the core of this template. From automatic
                        sitemap generation to structured data markup, everything is designed to help your
                        content rank better in search results.
                    </p>

                    <h3>📱 Social Media Ready</h3>
                    <p>
                        Share your content effortlessly with built-in social sharing components. Support for
                        Facebook, Twitter, LinkedIn, WhatsApp, and more platforms ensures your content reaches
                        the right audience.
                    </p>

                    <h3>🎨 Modern Design</h3>
                    <p>
                        Beautiful, responsive design using Tailwind CSS. Custom components and utilities make
                        it easy to create stunning user interfaces that work perfectly on all devices.
                    </p>

                    <h3>🛡️ Type Safe</h3>
                    <p>
                        Full TypeScript support with strict type checking ensures your code is reliable and
                        maintainable. Excellent IDE support with autocomplete and error detection.
                    </p>

                    <h2>Technology Stack</h2>
                    <ul>
                        <li><strong>Nuxt 4</strong> - The latest version of the Vue.js framework</li>
                        <li><strong>Vite</strong> - Next-generation frontend tooling</li>
                        <li><strong>Vue 3</strong> - Progressive JavaScript framework</li>
                        <li><strong>TypeScript</strong> - Type-safe JavaScript</li>
                        <li><strong>Tailwind CSS</strong> - Utility-first CSS framework</li>
                        <li><strong>Pinia</strong> - Intuitive, type safe store for Vue</li>
                    </ul>

                    <h2>Getting Started</h2>
                    <p>
                        Getting started with the Roobinium Nuxt Template is simple. Clone the repository,
                        install dependencies, and you're ready to build your next amazing web application.
                    </p>

                    <div class="bg-gray-50 p-6 rounded-lg my-8">
                        <h3 class="text-lg font-semibold mb-4">Quick Start Commands</h3>
                        <pre class="bg-gray-900 text-green-400 p-4 rounded overflow-x-auto"><code># Clone the repository
git clone https://github.com/your-repo/roobinium-nuxt-template.git

# Navigate to the project directory
cd roobinium-nuxt-template

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build</code></pre>
                    </div>

                    <h2>Contributing</h2>
                    <p>
                        We welcome contributions from the community! Whether it's bug reports, feature requests,
                        or code contributions, we appreciate your help in making this template even better.
                    </p>

                    <h2>Support</h2>
                    <p>
                        If you have any questions or need help with the template, please don't hesitate to
                        reach out. We're here to help you succeed with your project.
                    </p>
                </div>
            </div>
        </section>

        <!-- Social Sharing -->
        <section class="py-20 bg-gray-50">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">
                    Share This Page
                </h2>
                <p class="text-xl text-gray-600 mb-8">
                    Help others discover this amazing template
                </p>
                <SocialSharing />
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
// Page specific setup
definePageMeta({
    title: 'About',
    description: 'Learn more about the Roobinium Nuxt Template - a modern, fast, and SEO-optimized starter template'
})
</script>
