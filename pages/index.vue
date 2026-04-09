<template >
    <div :class="fontClass" class="page-wrapper">
        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="4">
                    <div class="UncleWaffle" :style="themeTextBar">
                        {{ $t('UncleWaffle') }}
                    </div>
                    <div class="HeroText">
                        {{ $t('HeroText') }}
                    </div>
                    <v-btn to="/about" rounded="xl" size="x-large" class="ga-8 mt-8" :style="themeButtonStyle">
                        {{ $t('click_me') }}
                    </v-btn>
                </v-col>

                <v-col cols="12" xs="12" sm="6" md="4">
                    <v-img :src="themeLogo" class="logoImg"/>
                </v-col>
                <!-- <v-col cols="12">
                    {{ random_key }}
                </v-col>
                <v-col cols="12">
                    <v-btn @click="generateKey">Random</v-btn>
                </v-col> -->
            </v-row>
        </v-container>

<!--    <v-container>
            <v-row class="align-center justify-center mt-n16">
                <v-btn to="/about" rounded="xl" size="x-large" class="ga-8" :style="themeButtonStyle">
                    {{ $t('click_me') }}
                </v-btn>
            </v-row>
        </v-container> -->
    </div>
</template>

<script lang="ts" setup>
import { useTheme } from 'vuetify'
import { useCommonStore } from '@/stores/common.store'
/* import general from '@/functions/general' */

import logoDark from '@/assets/images/logoDark.png'
import logoLight from '@/assets/images/logoLight.png'

const { locale } = useI18n()
/* console.log("locale: ", locale.value) */
const theme = useTheme()
const commonStore = useCommonStore()

const themeTextBar = computed(() => {
    return theme.global.current.value.dark ? 'color: #ecae5c' : 'color: #99231a'
})

const changeTheme = () => {
    let setTheme = theme.global.current.value.dark ? 'light' : 'dark'
    theme.global.name.value = setTheme
    commonStore.setTheme(setTheme)
}

const fontClass = computed(() => {
    return locale.value === 'en' ? 'font-lazy' : 'font-fc'
})

const themeLogo = computed(() => {
    return theme.global.current.value.dark ? logoDark : logoLight
})

const themeButtonStyle = computed(() => {
    return {
        backgroundColor: theme.global.current.value.dark ? '#ecae5c' : '#99231a',
        color: theme.global.current.value.dark ? '#291800' : '#ecae5c'
    }
})

/* onMounted(() => {
    commonStore.setLoading(true)
    setTimeout(() => {
        commonStore.setLoading(false)
    }, 500)

    generateKey()
}) */

/* const random_key = ref<string>('') */

/* const generateKey = () => {
    random_key.value = general.generateKeyID(10)
} */

</script>