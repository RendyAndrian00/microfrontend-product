import { importShared } from './__federation_fn_import.DnixOys_.js';

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production = {};

/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
function jsxProd(type, config, maybeKey) {
  var key = null;
  void 0 !== maybeKey && (key = "" + maybeKey);
  void 0 !== config.key && (key = "" + config.key);
  if ("key" in config) {
    maybeKey = {};
    for (var propName in config)
      "key" !== propName && (maybeKey[propName] = config[propName]);
  } else maybeKey = config;
  config = maybeKey.ref;
  return {
    $$typeof: REACT_ELEMENT_TYPE,
    type: type,
    key: key,
    ref: void 0 !== config ? config : null,
    props: maybeKey
  };
}
reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
reactJsxRuntime_production.jsx = jsxProd;
reactJsxRuntime_production.jsxs = jsxProd;

{
  jsxRuntime.exports = reactJsxRuntime_production;
}

var jsxRuntimeExports = jsxRuntime.exports;

const {useState} = await importShared('react');

const {useDispatch,useSelector} = await importShared('react-redux');
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Laptop Pro",
    price: 1299,
    category: "Electronics",
    stock: 15,
    image: "💻",
    description: "High-performance laptop for professionals"
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 199,
    category: "Audio",
    stock: 42,
    image: "🎧",
    description: "Premium sound quality with noise cancellation"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 299,
    category: "Wearables",
    stock: 28,
    image: "⌚",
    description: "Track your fitness and stay connected"
  },
  {
    id: 4,
    name: "USB-C Cable",
    price: 29,
    category: "Accessories",
    stock: 150,
    image: "🔌",
    description: "Fast charging and data transfer"
  },
  {
    id: 5,
    name: "4K Webcam",
    price: 149,
    category: "Electronics",
    stock: 33,
    image: "📷",
    description: "Crystal clear 4K video for streaming"
  },
  {
    id: 6,
    name: "Portable Charger",
    price: 49,
    category: "Accessories",
    stock: 67,
    image: "🔋",
    description: "20000mAh portable power bank"
  }
];
function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { user } = useSelector((state) => state.auth);
  const categories = ["All", ...new Set(SAMPLE_PRODUCTS.map((p) => p.category))];
  const filteredProducts = selectedCategory === "All" ? SAMPLE_PRODUCTS : SAMPLE_PRODUCTS.filter((p) => p.category === selectedCategory);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-lg shadow-md p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-gray-900 mb-2", children: "Products Module" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-gray-600 text-sm", children: [
        "Logged in as ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: user?.email })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-gray-700 mb-3", children: "Filter by Category" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: categories.map((category) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setSelectedCategory(category),
          className: `px-4 py-2 rounded-lg font-medium transition ${selectedCategory === category ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`,
          children: category
        },
        category
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: filteredProducts.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition bg-gray-50",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gradient-to-br from-green-50 to-green-100 h-48 flex items-center justify-center text-6xl", children: product.image }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-lg text-gray-900 mb-2", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 mb-3", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block bg-green-100 text-primary px-2 py-1 text-xs font-semibold rounded", children: product.category }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-gray-600", children: [
                "Stock: ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-gray-900", children: product.stock })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold text-primary", children: [
                "$",
                product.price
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  className: "bg-primary hover:bg-primary-dark text-white px-3 py-2 rounded transition text-sm font-medium",
                  onClick: () => {
                    console.log("[v0] Product added to cart:", product.name);
                  },
                  children: "Add to Cart"
                }
              )
            ] })
          ] })
        ]
      },
      product.id
    )) }),
    filteredProducts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600", children: "No products found in this category" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 bg-green-50 border border-green-200 rounded-lg p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-700", children: [
      "Showing ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: filteredProducts.length }),
      " products in",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", children: selectedCategory }),
      " category"
    ] }) })
  ] });
}

export { Products as default, jsxRuntimeExports as j };
