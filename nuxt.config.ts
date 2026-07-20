export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2026-07-17',
  experimental: {
    viteEnvironmentApi: true
  },
  devtools: { enabled: true },
  css: ['primeicons/primeicons.css', '~/assets/css/main.css'],
  modules: ['@primevue/nuxt-module'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'c-c - Local AI, Without Limits',
      meta: [
        {
          name: 'description',
          content:
            'c-c is the open workspace for local AI runtime, model hub, gateway, agents, AI network and workflows.'
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          property: 'og:title',
          content: 'c-c - Local AI, Without Limits'
        },
        {
          property: 'og:description',
          content:
            'Build, run and connect AI entirely on your own machine.'
        },
        {
          property: 'og:url',
          content: 'https://c-c.run'
        },
        {
          property: 'og:type',
          content: 'website'
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://c-c.run'
        },
        {
          rel: 'icon',
          href: '/favicon.svg',
          type: 'image/svg+xml'
        }
      ]
    }
  },
  primevue: {
    options: {
      ripple: true
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true
    }
  }
});
