import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  pages: true,
  ssr: false,
  css: ['~/assets/css/main.css'],
  plugins: ['~/plugins/pinia.ts'],
  app: {
    head: {
      title: "Uncle Waffle",
    }
  },
  build: {
    transpile: ['vuetify'],
  },
  modules: [
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }))
      })
    },
    "@nuxtjs/i18n"
  ],
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  i18n: {
    lazy: true,
    defaultLocale: "en",
    strategy: "no_prefix",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "no prefix",
      alwaysRedirect: true,
    },
    locales: [
      { code: "en", iso: "en-US", name: "English", file: "en.json" },
      { code: "th", iso: "th-TH", name: "ไทย", file: "th.json" },
    ],
  },
})
