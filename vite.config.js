import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 650,
    rolldownOptions: {
      onwarn(warning, defaultHandler) {
        const where = warning.id ?? warning.loc?.file ?? ''
        if (warning.code === 'EVAL' && where.includes('node_modules/3dmol')) return
        defaultHandler(warning)
      },
    },
  },
})
