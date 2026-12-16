/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

const APP_NAME = "The Watchmaker's Journal"

// https://vite.dev/config/
export default defineConfig({
  // Date de fabrication, affichée dans le Journal : permet de vérifier quelle version tourne sur un appareil.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  // Chemins relatifs : l'application fonctionne sous n'importe quel sous-dossier
  // GitHub Pages (https://<compte>.github.io/<dépôt>/) sans connaître le nom du dépôt.
  // Le routage utilise un HashRouter, donc toutes les routes restent servies par index.html.
  base: './',
  plugins: [
    react(),
    VitePWA({
      // Service Worker écrit à la main (src/sw.ts) et compilé par Vite.
      // NB : la stratégie generateSW échoue ici car workbox-build n'échappe pas
      // l'apostrophe du chemin « The Watchmaker's Journal » dans le code qu'il génère.
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      // L'utilisateur choisit quand recharger (évite d'interrompre une simulation en cours).
      registerType: 'prompt',
      // L'enregistrement est fait par le hook useRegisterSW (src/services/pwa).
      injectRegister: false,
      includeAssets: ['icons/favicon.ico', 'icons/apple-touch-icon-180x180.png', 'icons/logo.svg'],
      manifest: {
        id: './',
        name: APP_NAME,
        short_name: 'Watchmaker',
        description:
          "Plateforme d'apprentissage et de simulation horlogère : mouvements, histoire, documentation et journal d'atelier.",
        lang: 'fr',
        dir: 'ltr',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0e0b09',
        theme_color: '#1c1410',
        icons: [
          { src: 'icons/pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: 'icons/maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      injectManifest: {
        // Tout le shell applicatif est pré-caché : fonctionnement hors connexion dès la 1re visite.
        // Le lecteur PDF (module et worker .mjs, décodeurs .wasm des numérisations JBIG2 et JPEG 2000)
        // est pré-caché pour lire hors connexion. Les photographies et les polices standard PDF sont
        // mises en cache à la demande dans src/sw.ts ; les PDF importés vivent dans IndexedDB.
        globPatterns: ['**/*.{js,mjs,css,html,svg,png,ico,woff2,webmanifest,wasm,aac}'],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
