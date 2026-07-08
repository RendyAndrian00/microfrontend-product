import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './index.css'

// Sample product data
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Laptop Pro',
    price: 1299,
    category: 'Electronics',
    stock: 15,
    image: '💻',
    description: 'High-performance laptop for professionals',
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 199,
    category: 'Audio',
    stock: 42,
    image: '🎧',
    description: 'Premium sound quality with noise cancellation',
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 299,
    category: 'Wearables',
    stock: 28,
    image: '⌚',
    description: 'Track your fitness and stay connected',
  },
  {
    id: 4,
    name: 'USB-C Cable',
    price: 29,
    category: 'Accessories',
    stock: 150,
    image: '🔌',
    description: 'Fast charging and data transfer',
  },
  {
    id: 5,
    name: '4K Webcam',
    price: 149,
    category: 'Electronics',
    stock: 33,
    image: '📷',
    description: 'Crystal clear 4K video for streaming',
  },
  {
    id: 6,
    name: 'Portable Charger',
    price: 49,
    category: 'Accessories',
    stock: 67,
    image: '🔋',
    description: '20000mAh portable power bank',
  },
]

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const { user } = useSelector((state) => state.auth)

  const categories = ['All', ...new Set(SAMPLE_PRODUCTS.map((p) => p.category))]
  const filteredProducts =
    selectedCategory === 'All'
      ? SAMPLE_PRODUCTS
      : SAMPLE_PRODUCTS.filter((p) => p.category === selectedCategory)

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Products Module</h2>
        <p className="text-gray-600 text-sm">
          Logged in as <span className="font-semibold text-primary">{user?.email}</span>
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Filter by Category
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition bg-gray-50"
          >
            {/* Product Image/Icon */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 h-48 flex items-center justify-center text-6xl">
              {product.image}
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{product.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="inline-block bg-green-100 text-primary px-2 py-1 text-xs font-semibold rounded">
                    {product.category}
                  </span>
                </div>
                <span className="text-xs text-gray-600">
                  Stock: <span className="font-bold text-gray-900">{product.stock}</span>
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">${product.price}</span>
                <button
                  className="bg-primary hover:bg-primary-dark text-white px-3 py-2 rounded transition text-sm font-medium"
                  onClick={() => {
                    console.log('[v0] Product added to cart:', product.name)
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No products found in this category</p>
        </div>
      )}

      {/* Summary */}
      <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          Showing <span className="font-bold">{filteredProducts.length}</span> products in{' '}
          <span className="font-bold">{selectedCategory}</span> category
        </p>
      </div>
    </div>
  )
}
