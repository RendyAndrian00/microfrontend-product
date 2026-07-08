# Non-Monorepo Microfrontend Setup Guide

Panduan lengkap untuk membuat **3 repository terpisah** yang independent dan dapat di-deploy secara mandiri.

## Struktur Target

```
Repository 1: host-app
├── src/
│   ├── store/
│   ├── pages/
│   ├── components/
│   └── ...
├── vite.config.js
├── package.json
└── README.md

Repository 2: products-module
├── src/
│   ├── Products.jsx
│   ├── App.jsx
│   ├── bootstrap.jsx
│   └── ...
├── vite.config.js
├── package.json
└── README.md

Repository 3: orders-module
├── src/
│   ├── Orders.jsx
│   ├── App.jsx
│   ├── bootstrap.jsx
│   └── ...
├── vite.config.js
├── package.json
└── README.md
```

## Step-by-Step Migrasi ke Non-Monorepo

### 1. Extract Host App Repository

**Dari struktur saat ini:**
```
v0-project/
├── src/                  # ← Host app
├── modules/              # ← Hapus
├── vite.config.ts
└── package.json
```

**Menjadi:**
```
host-app/ (Repository baru)
├── src/                  # Copy dari v0-project/src
├── vite.config.js
├── package.json
├── .env.example
└── README.md
```

**Files yang di-copy:**
- `src/` (semua file host app)
- `vite.config.ts` (update remote URLs)
- `package.json`
- `index.html`
- `tailwind.config.js`
- `postcss.config.mjs`

### 2. Extract Products Module Repository

**Dari struktur saat ini:**
```
v0-project/modules/products-module/
└── src/
```

**Menjadi:**
```
products-module/ (Repository baru)
├── src/
│   ├── Products.jsx
│   ├── App.jsx
│   ├── bootstrap.jsx
│   └── index.css
├── vite.config.js
├── package.json
├── index.html
├── tailwind.config.js
├── postcss.config.mjs
├── .env.example
└── README.md
```

**Files yang di-copy:**
- `modules/products-module/src/`
- `modules/products-module/vite.config.js`
- `modules/products-module/package.json`
- Semua config files

### 3. Extract Orders Module Repository

Sama seperti Products Module, tapi untuk Orders.

## Konfigurasi untuk Non-Monorepo

### A. Host App vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import path from 'path'

export default defineConfig(({ command, mode }) => {
  // Determine remote URLs based on environment
  const remoteUrls = {
    development: {
      productsModule: 'http://localhost:5174/dist/remoteEntry.js',
      ordersModule: 'http://localhost:5175/dist/remoteEntry.js',
    },
    staging: {
      productsModule: 'https://products-module-staging.example.com/dist/remoteEntry.js',
      ordersModule: 'https://orders-module-staging.example.com/dist/remoteEntry.js',
    },
    production: {
      productsModule: 'https://products-module.example.com/dist/remoteEntry.js',
      ordersModule: 'https://orders-module.example.com/dist/remoteEntry.js',
    },
  }

  const urls = remoteUrls[mode] || remoteUrls.development

  return {
    plugins: [
      react(),
      federation({
        name: 'host',
        filename: 'remoteEntry.js',
        remotes: {
          productsModule: urls.productsModule,
          ordersModule: urls.ordersModule,
        },
        exposes: {
          './store': './src/store/index.js',
        },
        shared: [
          'react',
          'react-dom',
          'react-redux',
          'react-router-dom',
          '@reduxjs/toolkit',
        ],
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173,
      hmr: {
        port: 5173,
      },
    },
    build: {
      rollupOptions: {
        output: {
          chunkFileNames: 'assets/[name].[hash].js',
        },
      },
    },
  }
})
```

### B. Products Module vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import path from 'path'

export default defineConfig(({ command, mode }) => {
  const hostUrls = {
    development: 'http://localhost:5173/dist/remoteEntry.js',
    staging: 'https://host-staging.example.com/dist/remoteEntry.js',
    production: 'https://host.example.com/dist/remoteEntry.js',
  }

  const hostUrl = hostUrls[mode] || hostUrls.development

  return {
    plugins: [
      react(),
      federation({
        name: 'productsModule',
        filename: 'remoteEntry.js',
        remotes: {
          host: hostUrl,
        },
        exposes: {
          './Products': './src/Products.jsx',
        },
        shared: [
          'react',
          'react-dom',
          'react-redux',
          'react-router-dom',
          '@reduxjs/toolkit',
        ],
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
      rollupOptions: {
        output: {
          chunkFileNames: 'assets/[name].[hash].js',
        },
      },
    },
  }
})
```

### C. Orders Module vite.config.js

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import path from 'path'

export default defineConfig(({ command, mode }) => {
  const hostUrls = {
    development: 'http://localhost:5173/dist/remoteEntry.js',
    staging: 'https://host-staging.example.com/dist/remoteEntry.js',
    production: 'https://host.example.com/dist/remoteEntry.js',
  }

  const hostUrl = hostUrls[mode] || hostUrls.development

  return {
    plugins: [
      react(),
      federation({
        name: 'ordersModule',
        filename: 'remoteEntry.js',
        remotes: {
          host: hostUrl,
        },
        exposes: {
          './Orders': './src/Orders.jsx',
        },
        shared: [
          'react',
          'react-dom',
          'react-redux',
          'react-router-dom',
          '@reduxjs/toolkit',
        ],
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5175,
      hmr: {
        port: 5175,
      },
    },
    build: {
      rollupOptions: {
        output: {
          chunkFileNames: 'assets/[name].[hash].js',
        },
      },
    },
  }
})
```

## Environment Variables

### Host App (.env.local)

```
# Local development
VITE_PRODUCTS_MODULE_URL=http://localhost:5174/dist/remoteEntry.js
VITE_ORDERS_MODULE_URL=http://localhost:5175/dist/remoteEntry.js

# Atau gunakan vite.config mode untuk auto-config
# No env vars needed - akan use defaults dari vite.config
```

### Products Module (.env.local)

```
# Local development
VITE_HOST_URL=http://localhost:5173/dist/remoteEntry.js
VITE_PORT=5174
```

### Orders Module (.env.local)

```
# Local development
VITE_HOST_URL=http://localhost:5173/dist/remoteEntry.js
VITE_PORT=5175
```

## GitHub Repository Setup

### Repository 1: host-app

```bash
git init host-app
cd host-app

# Copy files dari v0-project
cp -r v0-project/src .
cp v0-project/vite.config.ts .
cp v0-project/package.json .
cp v0-project/index.html .
cp v0-project/tailwind.config.js .
cp v0-project/postcss.config.mjs .

# Setup git
git add .
git commit -m "Initial commit: Host app"
git remote add origin https://github.com/YOUR_ORG/host-app.git
git push -u origin main
```

### Repository 2: products-module

```bash
git init products-module
cd products-module

# Copy files
cp -r v0-project/modules/products-module/* .

# Setup git
git add .
git commit -m "Initial commit: Products module"
git remote add origin https://github.com/YOUR_ORG/products-module.git
git push -u origin main
```

### Repository 3: orders-module

```bash
git init orders-module
cd orders-module

# Copy files
cp -r v0-project/modules/orders-module/* .

# Setup git
git add .
git commit -m "Initial commit: Orders module"
git remote add origin https://github.com/YOUR_ORG/orders-module.git
git push -u origin main
```

## Deployment Strategy

### Option 1: Separate Deployment (Recommended)

```
┌─────────────────────────────────────────┐
│                Internet                 │
└──────────────────┬──────────────────────┘
        ┌──────────┴──────────┬──────────────┐
        │                    │              │
  ┌─────▼─────┐      ┌───────▼────┐  ┌────▼──────┐
  │  Host App │      │  Products  │  │  Orders   │
  │  vercel.  │      │  Netlify/  │  │  Netlify/ │
  │ /Netlify  │      │  AWS S3    │  │  AWS S3   │
  └───────────┘      └────────────┘  └───────────┘
    Port 5173         Port 5174        Port 5175
```

**Benefits:**
- Independent scaling
- Separate CI/CD pipelines
- Isolated failure zones
- Independent deployment schedules

### Option 2: Same Server, Different Ports

```bash
# Host App
PORT=3000 pnpm build
# Deploy to server

# Products Module
PORT=3001 pnpm build
# Deploy to same server, different port

# Orders Module
PORT=3002 pnpm build
# Deploy to same server, different port
```

## Running Locally (Non-Monorepo)

Setiap repository di-clone terpisah:

```bash
# Terminal 1: Clone dan run host-app
git clone https://github.com/YOUR_ORG/host-app.git
cd host-app
pnpm install
pnpm dev
# http://localhost:5173

# Terminal 2: Clone dan run products-module
git clone https://github.com/YOUR_ORG/products-module.git
cd products-module
pnpm install
pnpm dev
# http://localhost:5174

# Terminal 3: Clone dan run orders-module
git clone https://github.com/YOUR_ORG/orders-module.git
cd orders-module
pnpm install
pnpm dev
# http://localhost:5175
```

## Dependencies Between Repos

### Host App (Consumer)

- Memerlukan akses ke `Products Module` remoteEntry.js
- Memerlukan akses ke `Orders Module` remoteEntry.js
- Exports Redux store untuk digunakan oleh modules

**package.json:**
```json
{
  "dependencies": {
    "react": "^19",
    "react-dom": "^19",
    "react-redux": "^9.3.0",
    "react-router-dom": "^6.20.0",
    "@reduxjs/toolkit": "^2.12.0"
  },
  "devDependencies": {
    "@originjs/vite-plugin-federation": "^1.2.5",
    "vite": "^5.0.0"
  }
}
```

### Products Module (Remote)

- Konsumen dari Host App store
- Tidak perlu tahu tentang Orders Module

**package.json:**
```json
{
  "dependencies": {
    "react": "^19",
    "react-dom": "^19",
    "react-redux": "^9.3.0",
    "@reduxjs/toolkit": "^2.12.0"
  },
  "devDependencies": {
    "@originjs/vite-plugin-federation": "^1.2.5",
    "vite": "^5.0.0"
  }
}
```

### Orders Module (Remote)

- Konsumen dari Host App store
- Tidak perlu tahu tentang Products Module

**package.json:** (sama seperti Products Module)

## CI/CD Pipeline (GitHub Actions)

### Host App (.github/workflows/deploy.yml)

```yaml
name: Deploy Host App

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm build
      
      - name: Deploy to Vercel/Netlify
        run: |
          # Your deployment command here
          # Contoh: vercel --prod
          # Atau: netlify deploy --prod --dir=dist
```

### Products Module (.github/workflows/deploy.yml)

```yaml
name: Deploy Products Module

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm build
      
      - name: Deploy to CDN/Server
        run: |
          # Deploy ke CDN atau server terpisah
```

## Best Practices

1. **Versioning**
   ```bash
   # Setiap repo memiliki version sendiri
   # host-app v1.0.0
   # products-module v2.1.3
   # orders-module v1.5.0
   ```

2. **Shared Dependencies**
   ```json
   {
     "peerDependencies": {
       "react": "^19",
       "react-dom": "^19",
       "react-redux": "^9.3.0"
     }
   }
   ```

3. **API Compatibility**
   - Maintain backward compatibility untuk store exports
   - Use semantic versioning untuk public API

4. **Testing**
   ```bash
   # Setiap repo tested independently
   pnpm test
   ```

5. **Documentation**
   - Setiap repo punya README lengkap
   - Dokumentasi breaking changes
   - API documentation untuk shared exports

## Troubleshooting

### Module tidak load di development

**Problem:** `Error: Cannot find module`

**Solution:**
```bash
# Pastikan semua 3 dev servers running
# Terminal 1: pnpm dev (port 5173)
# Terminal 2: pnpm dev (port 5174)
# Terminal 3: pnpm dev (port 5175)

# Clear browser cache
# Hard refresh: Ctrl+Shift+R (Linux/Windows) atau Cmd+Shift+R (Mac)
```

### Remote entry tidak found

**Problem:** `Failed to load remoteEntry.js`

**Solution:**
```javascript
// Cek vite.config.js remotes URL
remotes: {
  productsModule: 'http://localhost:5174/dist/remoteEntry.js',
  // ✓ Port harus sesuai
  // ✓ Path harus /dist/remoteEntry.js
}
```

### Berbeda version React/Redux

**Problem:** `Multiple versions of React`

**Solution:**
```javascript
// vite.config.js - pastikan shared dependencies sama
shared: [
  'react@^19',          // Specify version
  'react-dom@^19',
  'react-redux@^9.3.0',
  '@reduxjs/toolkit@^2.12.0',
]
```

## Summary

✅ **Non-Monorepo Setup sudah ready:**
- 3 repository terpisah dan independent
- Module Federation untuk komunikasi antar modules
- Redux store sharing untuk state management
- Flexible deployment options
- Production-ready configuration
