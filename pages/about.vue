<template>
    <div :class="fontClass">
        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="6">
                    <div class="Topic" :style="themeTextBar">
                        {{ $t('why_choose_us') }}
                    </div>
                    <div class="contentText">
                        {{ $t('content_why_choose') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="4" class="d-flex flex-column align-center">
                    <v-img :src="FlourImg" class="aboutImg"></v-img>
                    <div class="contentText">
                        {{ $t('FlourText') }}
                    </div>
                </v-col>
                <v-col cols="12" xs="12" sm="6" md="4" class="d-flex flex-column align-center">
                    <v-img :src="WaffleImg" class="aboutImg"></v-img>
                    <div class="contentText">
                        {{ $t('WaffleText') }}
                    </div>
                </v-col>
                <v-col cols="12" xs="12" sm="6" md="4" class="d-flex flex-column align-center">
                    <v-img :src="PackageImg" class="aboutImg"></v-img>
                    <div class="contentText">
                        {{ $t('packageText') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center mt-16">
                <v-col cols="12" xs="12" sm="6" md="5">
                    <div class="Topic" :style="themeTextBar">
                        {{ $t('topic_menu') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="5">
                    <v-img :src="WFmilkImg" class="WaffleImg"></v-img>
                </v-col>
                <v-col cols="12" xs="12" sm="6" md="5">
                    <div class="TopicMenu">
                        {{ $t('WF_milk') }}
                    </div>
                    <div class="contentText">
                        {{ $t('WF_milk_text') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="5">
                    <v-img :src="WFraisinImg" class="WaffleImg"></v-img>
                </v-col >
                <v-col cols="12" xs="12" sm="6" md="5">
                    <div class="TopicMenu">
                        {{ $t('WF_raisin') }}
                    </div>
                    <div class="contentText">
                        {{ $t('WF_raisin_text') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="5">
                    <v-img :src="WFcornImg" class="WaffleImg"></v-img>
                </v-col>
                <v-col cols="12" xs="12" sm="6" md="5">
                    <div class="TopicMenu">
                        {{ $t('WF_corn') }}
                    </div>
                    <div class="contentText">
                        {{ $t('WF_corn_text') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <v-container class="hero-container d-flex align-center justify-center text-center" fluid>
            <v-row class="align-center justify-center">
                <v-col cols="12" xs="12" sm="6" md="5">
                    <v-img :src="WFchocolateImg" class="WaffleImg"></v-img>
                </v-col>
                <v-col cols="12" xs="12" sm="6" md="5">
                    <div class="TopicMenu">
                        {{ $t('WF_chocolate') }}
                    </div>
                    <div class="contentText">
                        {{ $t('WF_chocolate_text') }}
                    </div>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script lang="ts" setup>
import { useTheme } from 'vuetify'
import { useCommonStore } from '@/stores/common.store'

import FlourImg from '@/assets/images/Flour.png'
import WaffleImg from '@/assets/images/Waffle.png'
import PackageImg from '@/assets/images/Package.png'
import WFmilkImg from '@/assets/images/WF_milk.png'
import WFraisinImg from '@/assets/images/WF_raisin.png'
import WFcornImg from '@/assets/images/WF_corn.png'
import WFchocolateImg from '@/assets/images/WF_chocolate.png'

const theme = useTheme()
const commonStore = useCommonStore()
const { locale } = useI18n()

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