<template>
    <div :class="`app-bar ${fontClass}`">
        <v-app-bar :elevation="0" :color="barColor" :style="themeTextBar" :extension-height="100">
            <v-app-bar-title>
                <div class="d-flex alight-center">
                    <div class="ml-1 position-relative">
                        UNCLE<br>WAFFLE
                    </div>
                    <div>
                        <v-img :src="themeLogo" width="50" style="transform: translate(-1%, 10%);"/>
                    </div>
                </div>
                
            </v-app-bar-title>
            <v-spacer></v-spacer>
            <div class="d-flex mr-6">
                <v-btn v-for="(item, index) in json_app_bar_items" :key="index" variant="text" :to="item.route" rounded>
                    {{ $t(item.title) }}
                </v-btn>
                <v-btn @click="changeTheme" rounded>
                    <v-icon class="mr-2">{{ themeIcon }}</v-icon>
                    {{ $t(themeText) }}
                </v-btn>
                <v-btn @click="changeLanguage" rounded>
                    {{ $t('change_language') }}
                </v-btn>
            </div>
        </v-app-bar>
    </div>
</template>

<script lang="ts" setup>

import { useTheme } from 'vuetify'
import { useCommonStore } from '~/stores/common.store'
import json_app_bar_items from '@/assets/json/app_bar_items.json'

import logoDark from '@/assets/images/logoDark.png'
import logoLight from '@/assets/images/logoLight.png'

const theme = useTheme()
const commonStore = useCommonStore()
const { t,locale, setLocale } = useI18n()

const themeText = computed(() => {
    return theme.global.current.value.dark ? 'theme.dark' : 'theme.light'
})

const themeTextBar = computed(() => {
    return theme.global.current.value.dark ? 'color: #ecae5c' : 'color: #99231a'
})

const themeIcon = computed(() => {
    return theme.global.current.value.dark ? 'mdi-weather-night' : 'mdi-white-balance-sunny'
})

const themeLogo = computed(() => {
    return theme.global.current.value.dark ? logoDark : logoLight
})

const changeTheme = () => {
    let setTheme = theme.global.current.value.dark ? 'light' : 'dark'
    theme.global.name.value = setTheme
    commonStore.setTheme(setTheme)
}

const changeLanguage = () => {
    setLocale(locale.value === 'en' ? 'th' : 'en')
}

const fontClass = computed(() => {
    return locale.value === 'en' ? 'font-lazy' : 'font-fc'
})

const barColor = computed(() => {
    return theme.global.current.value.dark ? '#291800' : '#ecae5c'
})
</script>