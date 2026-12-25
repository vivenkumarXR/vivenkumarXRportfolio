import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React and Vite's own helper go in a file of their own. Left alone they land in the 3D
          // file, and then every visitor downloads the 3D library up front.
          if (id.includes('vite/preload-helper')) return 'react'
          if (/node_modules\/(react|react-dom|scheduler|use-sync-external-store)\//.test(id)) return 'react'
          if (id.includes('node_modules/three')) return 'three'
          if (id.includes('@react-three')) return 'react-three'
        },
      },
    },
  },
})
