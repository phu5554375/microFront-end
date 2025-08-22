import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation"

export default defineConfig({
  preview: {
    port: 5005,
  },
  plugins: [
    react(),
    federation({
      name: "remote-a",
      filename: "remote-a-source.js",
      exposes: {
        "./App": "./src/App.tsx",
        "./pages/Home": "./src/pages/Home.tsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    target: "es2022"
  },
})