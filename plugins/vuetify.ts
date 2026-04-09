import { useCommonStore } from '~/stores/common.store'
import '@mdi/font/css/materialdesignicons.css'
import { useI18n } from 'vue-i18n'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((app) => {
const commonStore = useCommonStore()

if(import.meta.client) {
  commonStore.initTheme()
}

  const vuetify = createVuetify({
    theme: {
      defaultTheme: commonStore.state.theme || 'light',
      themes: {
        light: {
          colors: {
            background: '#f2f1ee'
          }
        },
        dark: {
          colors: {
            background: '#121212'
          }
        }
      }
    }
  })
  app.vueApp.use(vuetify)
})


