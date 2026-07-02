// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Atelier Capillaire — Salon de coiffure à Toulouse, Saint-Cyprien',
      meta: [
        {
          name: 'description',
          content:
            "Atelier Capillaire, salon de coiffure mixte à Toulouse Saint-Cyprien. Coupe, coloration végétale, soins et coiffure événementielle, dans une approche sur-mesure et sans précipitation."
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@1,400;1,500;1,600&family=Archivo:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
})
