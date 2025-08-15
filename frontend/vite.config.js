import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'url'
import commonjs from '@rollup/plugin-commonjs'

export default defineConfig({
  plugins: [
    vue(),
    commonjs({
      include: /node_modules/
    })
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  },
  optimizeDeps: {
    include: [
      'object-assign',
      'point-in-polygon',
      'leaflet',
      'vue3-leaflet'
    ]
  },
  define: {
    'process.env': {}
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      'object-assign': 'object-assign',
      'point-in-polygon': 'point-in-polygon'
    }
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
      include: [/node_modules/]
    }
  }
})