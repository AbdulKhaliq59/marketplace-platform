import { mockProducts, mockOrders, type Product, type Order } from "./products"

export interface AdminStats {
  totalProducts: number
  totalOrders: number
  totalRevenue: number
  totalSellers: number
  totalCustomers: number
  recentOrders: Order[]
  topProducts: (Product & { orderCount: number })[]
  revenueByMonth: { month: string; revenue: number }[]
  ordersByStatus: { status: string; count: number }[]
}

export interface User {
  id: string
  name: string
  email: string
  role: "customer" | "seller" | "admin"
  businessType?: "coffee_shop" | "restaurant" | "grocery_store"
  createdAt: Date
  isActive: boolean
}

// Mock users data
export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@customer.com",
    role: "customer",
    createdAt: new Date("2024-01-10"),
    isActive: true,
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@brewbean.com",
    role: "seller",
    businessType: "coffee_shop",
    createdAt: new Date("2024-01-05"),
    isActive: true,
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike@chenskitchen.com",
    role: "seller",
    businessType: "restaurant",
    createdAt: new Date("2024-01-08"),
    isActive: true,
  },
  {
    id: "4",
    name: "Lisa Green",
    email: "lisa@freshmarket.com",
    role: "seller",
    businessType: "grocery_store",
    createdAt: new Date("2024-01-12"),
    isActive: true,
  },
  {
    id: "5",
    name: "Admin User",
    email: "admin@marketplace.com",
    role: "admin",
    createdAt: new Date("2024-01-01"),
    isActive: true,
  },
]

export const adminService = {
  getStats: (): AdminStats => {
    const totalProducts = mockProducts.filter((p) => p.isActive).length
    const totalOrders = mockOrders.length
    const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0)
    const sellers = mockUsers.filter((u) => u.role === "seller" && u.isActive)
    const customers = mockUsers.filter((u) => u.role === "customer" && u.isActive)

    // Recent orders (last 5)
    const recentOrders = mockOrders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 5)

    // Top products by order count
    const productOrderCounts = mockOrders.reduce(
      (acc, order) => {
        order.items.forEach((item) => {
          acc[item.productId] = (acc[item.productId] || 0) + item.quantity
        })
        return acc
      },
      {} as Record<string, number>,
    )

    const topProducts = mockProducts
      .map((product) => ({
        ...product,
        orderCount: productOrderCounts[product.id] || 0,
      }))
      .sort((a, b) => b.orderCount - a.orderCount)
      .slice(0, 5)

    // Revenue by month (mock data)
    const revenueByMonth = [
      { month: "Jan", revenue: 12500 },
      { month: "Feb", revenue: 15200 },
      { month: "Mar", revenue: 18900 },
      { month: "Apr", revenue: 22100 },
      { month: "May", revenue: 19800 },
      { month: "Jun", revenue: 25400 },
    ]

    // Orders by status
    const ordersByStatus = mockOrders.reduce(
      (acc, order) => {
        const existing = acc.find((item) => item.status === order.status)
        if (existing) {
          existing.count++
        } else {
          acc.push({ status: order.status, count: 1 })
        }
        return acc
      },
      [] as { status: string; count: number }[],
    )

    return {
      totalProducts,
      totalOrders,
      totalRevenue,
      totalSellers: sellers.length,
      totalCustomers: customers.length,
      recentOrders,
      topProducts,
      revenueByMonth,
      ordersByStatus,
    }
  },

  getAllUsers: (): User[] => {
    return mockUsers
  },

  updateUserStatus: (userId: string, isActive: boolean): User | null => {
    const user = mockUsers.find((u) => u.id === userId)
    if (user) {
      user.isActive = isActive
      return user
    }
    return null
  },

  deleteUser: (userId: string): boolean => {
    const index = mockUsers.findIndex((u) => u.id === userId)
    if (index !== -1) {
      mockUsers.splice(index, 1)
      return true
    }
    return false
  },
}
