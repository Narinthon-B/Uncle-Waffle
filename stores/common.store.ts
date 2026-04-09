import { defineStore } from "pinia"

export const useCommonStore = defineStore("common", () => {

    const state = reactive({
        loading: false,
        theme: "light"
    })

    const setLoading = (value: boolean) => {
        state.loading = value
    }

    const setTheme = (theme: string) => {
        state.theme = theme
        if (import.meta.client) {
            localStorage.setItem("theme", theme)
        }
    }

    const initTheme = async () => {
        if(import.meta.client){
            const theme = localStorage.getItem("theme")
            if (theme) {
                state.theme = theme
            }
        }
    }

    return {
        state,
        setLoading,
        setTheme,
        initTheme
    }

})