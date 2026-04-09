<template>
    <v-dialog v-model="commonStore.state.loading" persistent>
        <v-row class="align-center text-center">
            <v-col cols="12">
                <v-progress-circular :size="70" :width="7" indeterminate></v-progress-circular>
            </v-col>
        </v-row>
    </v-dialog>
</template>

<script lang="ts" setup>

import { useCommonStore } from '~/stores/common.store';
const commonStore = useCommonStore()

</script>