import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

/**
 * Génère les icônes PWA (favicon, icônes Android/desktop, maskable, apple-touch-icon)
 * à partir de public/icons/logo.svg.  Commande : npm run generate-icons
 *
 * iOS remplit la transparence en noir : on impose le fond brun sombre de l'identité visuelle.
 */
const background = '#1c1410'

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background } },
  },
  images: ['public/icons/logo.svg'],
})
