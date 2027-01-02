import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react({
    include: "**/*.jsx"
  })],
  server: {
    host: true,
    watch: {
      usePolling: true
    },
  },
});
