import { defineStore } from "pinia";

export const useAuth = defineStore('useAuth', {
    state: () => ({
        token: import.meta.client ? localStorage.getItem('token') : null
    }),
    persist: true,

    getters: {
        isAuthenticated: state => !!state.token
    },

    actions: {
        async login(context) {
            const res = await $fetch(`${import.meta.env.VITE_BASE_URL}/Accounts/login`, {
                method: 'POST',
                body: context
            })

            if (res.token) {
                this.token = res.token
                localStorage.setItem('token', res.token)
                await navigateTo('/')
            } else {
                await navigateTo('/login')
            }
        },

        async logOut() {
            this.token = null
            localStorage.removeItem('token')
            await navigateTo('/login')
        }
    }
})