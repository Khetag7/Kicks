// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  modules: [
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@pinia/nuxt'
  ],
  
  app: {
    head: {
      title: 'Kicks', 
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        // { rel: 'icon', type: 'image/x-icon', href: '/favicon.png' },
      ],
    },
  },
  
  css: [
    // '@/assets/styles/style.scss'
  ],
  
  
})
