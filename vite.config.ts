
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/GymPrisma-3D/',
  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'GymPrisma-3D',
        short_name: 'GymPrisma',
        description: 'Explore uma academia interativa em 3D.',
        theme_color: '#111827',
        background_color: '#111827',
        display: 'standalone',
        start_url: '/GymPrisma-3D/',
        scope: '/GymPrisma-3D/',
        icons: [
          {
            src: '/GymPrisma-3D/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/GymPrisma-3D/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
        ],
      },
    }),
  ],
})
