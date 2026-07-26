import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      "react-app-runner-145020362480.us-central1.run.app"
    ]
  }
})