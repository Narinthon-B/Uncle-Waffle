<template>
    <v-responsive>
        <div>
        <v-app class="d-flex flex-column fill-height" :style="HomeBackground">
            <FullscreenLoading />
            <AppBar />
            <View />
            <Footer />
        </v-app>
        </div>
    </v-responsive>
</template>

<script lang="ts" setup>

import AppBar from './appBar.vue'
import Footer from './footer.vue'
import View from './view.vue'
import { useTheme } from 'vuetify'

const theme = useTheme()
const route = useRoute()

const isHome = computed(() => route.path === '/')

const HomeBackground = computed(() => {
    if (!isHome.value) return {}
    return {
        backgroundColor: theme.global.current.value.dark ? '#291800' : '#ecae5c'
    }
})

</script>