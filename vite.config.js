import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import path from 'path'

export default defineConfig(({ command, mode }) => {
  // Host URLs untuk berbagai environment
  const hostUrls = {
    development: process.env.VITE_HOST_URL || "http://localhost:5173/assets/remoteEntry.js",
    staging: process.env.VITE_HOST_URL || 'https://host-staging.example.com/dist/remoteEntry.js',
    production: process.env.VITE_HOST_URL || 'https://host.example.com/dist/remoteEntry.js',
  }

  const hostUrl = hostUrls[mode] || hostUrls.development

  return {
    plugins: [
      react(),
      federation({
        name: 'productsModule',
        filename: 'remoteEntry.js',
        exposes: {
          './Products': './src/Products.jsx',
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: false,
          },
          "react-dom": {
            singleton: true,
            requiredVersion: false,
          },
          "react-redux": {
            singleton: true,
            requiredVersion: false,
          },
          "react-router-dom": {
            singleton: true,
            requiredVersion: false,
          },
          "@reduxjs/toolkit": {
            singleton: true,
            requiredVersion: false,
          },
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5174,
      hmr: {
        port: 5174,
      },
    },
    build: {
      target: "esnext",
      modulePreload: false,
      minify: false,
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          chunkFileNames: "assets/[name].[hash].js",
        },
      },
    },
  }
})
