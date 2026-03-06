import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/neon-drift/', // REPLACE 'neon-drift' with your repo name
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  }
})
