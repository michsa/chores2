import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // the service worker is only enabled for production builds by default,
      // so it won't interfere during development
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Chores',
        short_name: 'Chores',
        description:
          'Manage recurring and one-off tasks, track completions and points.',
        theme_color: '#131313',
        background_color: '#000000',
        display: 'standalone',
        start_url: '/',
      },
    }),
  ],
})