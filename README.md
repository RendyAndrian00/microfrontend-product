# Products Module

A Vite-based remote module that displays product listings with category filtering. This module is designed to be consumed by the Host App via Webpack Module Federation.

## Features

- Product grid display with responsive layout
- Category-based filtering
- Custom green theme (independent styling)
- Redux integration to access authenticated user
- Tailwind CSS with custom primary color configuration

## Running Standalone

```bash
cd modules/products-module
pnpm install
pnpm dev
```

Server starts on http://localhost:5174

## Module Exposed

This module exposes:
- `./Products` - Main Products component

## Integration with Host App

The Host App (running on port 5173) loads this module via Module Federation:

```javascript
remotes: {
  productsModule: 'http://localhost:5174/dist/remoteEntry.js'
}
```

## Features

### Product Display
- 6 sample products with icons and descriptions
- Stock availability indicator
- Price display
- "Add to Cart" button

### Filtering
- Filter by category (All, Electronics, Audio, Wearables, Accessories)
- Category badges for quick identification
- Product count summary

### Styling
- Primary color: #059669 (Green)
- Independent Tailwind CSS configuration
- Responsive grid layout (1 col mobile, 2 cols tablet, 3 cols desktop)

## Accessing Redux State

```javascript
import { useSelector } from 'react-redux'

const { user } = useSelector(state => state.auth)
```

## Modifying Products

Edit `src/Products.jsx` to:
- Add more products to `SAMPLE_PRODUCTS` array
- Modify category filtering logic
- Change styling and theme colors

Update `tailwind.config.js` to customize the primary green color:
```javascript
colors: {
  primary: '#059669',    // Change this
  'primary-dark': '#047857',
}
```

## Building

```bash
pnpm build
```

Output: `dist/remoteEntry.js` and related chunks

## Shared Dependencies

Dependencies shared with Host App via Module Federation:
- react
- react-dom
- react-redux
- @reduxjs/toolkit
