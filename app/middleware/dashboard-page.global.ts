export default defineNuxtRouteMiddleware(async to => {
  const page = to.meta.menu?.page

  if (!page) return

  const exists = await queryCollection('pages').path(page).first()

  if (!exists) return navigateTo('/dashboard')
})
