export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuth()

    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return navigateTo('/login')
    }
})