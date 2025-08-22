import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation"

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote-a-app",
      remotes: {
        remote_a: "http://localhost:5005/assets/remote-a-source.js",
      },
    }),
  ],
  build: {
    target: "es2022"
  },
})