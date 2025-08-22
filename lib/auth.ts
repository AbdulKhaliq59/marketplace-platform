export type UserRole = "customer" | "seller" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  businessName?: string // For sellers
  businessType?: "coffee_shop" | "restaurant" | "grocery_store" // For sellers
  createdAt: Date
}

// Mock user data for demonstration
export const mockUsers: User[] = [
  {
    id: "1",
    email: "john@customer.com",
    name: "John Doe",
    role: "customer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "sarah@coffeeshop.com",
    name: "Sarah Wilson",
    role: "seller",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    businessName: "Brew & Bean Coffee",
    businessType: "coffee_shop",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    email: "mike@restaurant.com",
    name: "Mike Chen",
    role: "seller",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    businessName: "Chen's Kitchen",
    businessType: "restaurant",
    createdAt: new Date("2024-01-08"),
  },
  {
    id: "4",
    email: "admin@marketplace.com",
    name: "Admin User",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
    createdAt: new Date("2024-01-01"),
  },
]

// Simple authentication state management
let currentUser: User | null = null

export const authService = {
  login: async (email: string, password: string): Promise<User | null> => {
    // Mock authentication - in real app, this would call an API
    const user = mockUsers.find((u) => u.email === email)
    if (user && password === "password123") {
      currentUser = user
      localStorage.setItem("currentUser", JSON.stringify(user))
      return user
    }
    return null
  },

  register: async (userData: Omit<User, "id" | "createdAt">): Promise<User> => {
    // Mock registration
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    mockUsers.push(newUser)
    currentUser = newUser
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    return newUser
  },

  logout: () => {
    currentUser = null
    localStorage.removeItem("currentUser")
  },

  getCurrentUser: (): User | null => {
    if (currentUser) return currentUser

    // Try to restore from localStorage
    const stored = localStorage.getItem("currentUser")
    if (stored) {
      currentUser = JSON.parse(stored)
      return currentUser
    }

    return null
  },

  isAuthenticated: (): boolean => {
    return !!authService.getCurrentUser()
  },

  hasRole: (role: UserRole): boolean => {
    const user = authService.getCurrentUser()
    return user?.role === role
  },
}
