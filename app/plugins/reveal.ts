export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  const getObserver = () => {
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer?.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
      )
    }
    return observer
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps() {
      return { 'data-reveal': '' }
    },
    mounted(el: HTMLElement) {
      el.setAttribute('data-reveal', '')
      getObserver().observe(el)
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    }
  })
})
