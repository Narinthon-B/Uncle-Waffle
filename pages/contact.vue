<template>
    <div :class="fontClass">
        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="6">
                    <div class="TopicContact" :style="themeTextBar">
                        {{ $t('FAQ') }}
                    </div>
                    <div class="mx-auto" style="max-width: 900px;">
                        <v-expansion-panels>
                            <v-expansion-panel v-for="(faq, i) in faqs" :key="i" :title="t(faq.q)" :text="t(faq.a)" class="contentText"></v-expansion-panel>
                        </v-expansion-panels>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="auto">
                    <iframe class="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30965.09684358272!2d100.58841551592232!3d14.039512365435831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2801cc4ec2aff%3A0xbfec6d0816ab0b14!2z4Lih4Lir4Liy4Lin4Li04LiX4Lii4Liy4Lil4Lix4Lii4LiB4Lij4Li44LiH4LmA4LiX4Lie!5e0!3m2!1sth!2sth!4v1751031112205!5m2!1sth!2sth" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </v-col>
                
                <v-col>
                    <div class="TopicContact" :style="themeTextBar">{{ $t('Contact') }}</div>
                    <div class="TopicMenu">{{ $t('email') }}</div>
                    <div class="content_contactText">Uncle.waffle@gmail.com</div>
                    <div class="TopicMenu">{{ $t('call') }}</div>
                    <div class="content_contactText">123-456-7890</div>
                    <div class="TopicMenu">{{ $t('follow') }}</div>
                    <a href="https://www.tiktok.com/@jedi_coders/video/7261930601693859105?is_from_webapp=1&sender_device=pc&web_id=7520465436401714708" target="_blank">
                        <v-icon icon="mdi-facebook" size="large" class="ma-3"></v-icon>
                    </a>
                    <a href="https://www.tiktok.com/@sophany.it/video/7374657409542819105?is_from_webapp=1&sender_device=pc&web_id=7520465436401714708" target="_blank">
                        <v-icon icon="mdi-instagram" size="large" class="ma-3"></v-icon>
                    </a>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script lang="ts" setup>

import { useTheme } from 'vuetify'
import { useCommonStore } from '@/stores/common.store'
import { useI18n } from 'vue-i18n'

const theme = useTheme()
const commonStore = useCommonStore()
const { t, locale } = useI18n()

const faqs = [
    {q: 'Q1', a: 'Ans1'},
    {q: 'Q2', a: 'Ans2'},
    {q: 'Q3', a: 'Ans3'},
    {q: 'Q4', a: 'Ans4'},
]

const fontClass = computed(() => {
    return locale.value === 'en' ? 'font-lazy' : 'font-fc'
})

const themeTextBar = computed(() => {
    return theme.global.current.value.dark ? 'color: #ecae5c' : 'color: #99231a'
})

onMounted(() => {
    commonStore.setLoading(true)
    setTimeout(() => {
        commonStore.setLoading(false)
    }, 2000)

})

</script>