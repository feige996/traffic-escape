import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // The game is served from https://unibest.tech/traffic-escape/.
  base: '/traffic-escape/',
  test: {
    environment: 'node',
    include: ['tests/**/*.spec.ts'],
  },
})
