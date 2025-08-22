export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  sellerId: string
  sellerName: string
  businessType: "coffee_shop" | "restaurant" | "grocery_store"
  stock: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  sellerId: string
  items: OrderItem[]
  total: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered" | "cancelled"
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

// Mock products data
export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Premium Arabica Coffee Beans",
    description: "Freshly roasted premium arabica coffee beans with rich flavor and aroma",
    price: 24.99,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop",
    sellerId: "2",
    sellerName: "Brew & Bean Coffee",
    businessType: "coffee_shop",
    stock: 50,
    isActive: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Artisan Croissant",
    description: "Buttery, flaky croissant baked fresh daily",
    price: 3.5,
    category: "Pastry",
    image: "https://images.unsplash.com/photo-1555507036-ab794f4afe5e?w=400&h=300&fit=crop",
    sellerId: "2",
    sellerName: "Brew & Bean Coffee",
    businessType: "coffee_shop",
    stock: 25,
    isActive: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "3",
    name: "Kung Pao Chicken",
    description: "Spicy stir-fried chicken with peanuts and vegetables",
    price: 16.99,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1603133872878-ce9b6c11b08e?w=400&h=300&fit=crop",
    sellerId: "3",
    sellerName: "Chen's Kitchen",
    businessType: "restaurant",
    stock: 15,
    isActive: true,
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-12"),
  },
  {
    id: "4",
    name: "Organic Bananas",
    description: "Fresh organic bananas, perfect for snacking",
    price: 2.99,
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
    sellerId: "4",
    sellerName: "Fresh Market",
    businessType: "grocery_store",
    stock: 100,
    isActive: true,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
]

// Mock orders data
export const mockOrders: Order[] = [
  {
    id: "order-1",
    customerId: "1",
    customerName: "John Doe",
    customerEmail: "john@customer.com",
    sellerId: "2",
    items: [
      {
        productId: "1",
        productName: "Premium Arabica Coffee Beans",
        quantity: 2,
        price: 24.99,
        total: 49.98,
      },
      {
        productId: "2",
        productName: "Artisan Croissant",
        quantity: 3,
        price: 3.5,
        total: 10.5,
      },
    ],
    total: 60.48,
    status: "confirmed",
    createdAt: new Date("2024-01-16"),
    updatedAt: new Date("2024-01-16"),
  },
  {
    id: "order-2",
    customerId: "1",
    customerName: "John Doe",
    customerEmail: "john@customer.com",
    sellerId: "3",
    items: [
      {
        productId: "3",
        productName: "Kung Pao Chicken",
        quantity: 1,
        price: 16.99,
        total: 16.99,
      },
    ],
    total: 16.99,
    status: "preparing",
    createdAt: new Date("2024-01-17"),
    updatedAt: new Date("2024-01-17"),
  },
]

export const productService = {
  getProductsBySeller: (sellerId: string): Product[] => {
    return mockProducts.filter((product) => product.sellerId === sellerId)
  },

  getOrdersBySeller: (sellerId: string): Order[] => {
    return mockOrders.filter((order) => order.sellerId === sellerId)
  },

  getAllProducts: (): Product[] => {
    return mockProducts.filter((product) => product.isActive)
  },

  getProductById: (id: string): Product | null => {
    return mockProducts.find((product) => product.id === id) || null
  },

  getProductsByCategory: (category: string): Product[] => {
    return mockProducts.filter((product) => product.isActive && product.category === category)
  },

  searchProducts: (query: string): Product[] => {
    const lowercaseQuery = query.toLowerCase()
    return mockProducts.filter(
      (product) =>
        product.isActive &&
        (product.name.toLowerCase().includes(lowercaseQuery) ||
          product.description.toLowerCase().includes(lowercaseQuery) ||
          product.category.toLowerCase().includes(lowercaseQuery) ||
          product.sellerName.toLowerCase().includes(lowercaseQuery)),
    )
  },

  getCategories: (): string[] => {
    const categories = mockProducts.filter((product) => product.isActive).map((product) => product.category)
    return [...new Set(categories)]
  },

  addProduct: (product: Omit<Product, "id" | "createdAt" | "updatedAt">): Product => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    mockProducts.push(newProduct)
    return newProduct
  },

  updateProduct: (id: string, updates: Partial<Product>): Product | null => {
    const index = mockProducts.findIndex((p) => p.id === id)
    if (index === -1) return null

    mockProducts[index] = {
      ...mockProducts[index],
      ...updates,
      updatedAt: new Date(),
    }
    return mockProducts[index]
  },

  deleteProduct: (id: string): boolean => {
    const index = mockProducts.findIndex((p) => p.id === id)
    if (index === -1) return false

    mockProducts.splice(index, 1)
    return true
  },

  updateOrderStatus: (orderId: string, status: Order["status"]): Order | null => {
    const index = mockOrders.findIndex((o) => o.id === orderId)
    if (index === -1) return null

    mockOrders[index] = {
      ...mockOrders[index],
      status,
      updatedAt: new Date(),
    }
    return mockOrders[index]
  },
}
