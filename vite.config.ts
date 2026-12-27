import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    base:
      env.VITE_BASE_PATH ||
      (command === 'build' ? '/portfolio_designer/' : '/'),
    plugins: [react(), tailwindcss()],
  }
})
