"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { productService } from "@/lib/products"
import { useAuth } from "@/components/auth/auth-provider"
import { Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react"

export function DashboardStats() {
  const { user } = useAuth()

  if (!user) return null

  const products = productService.getProductsBySeller(user.id)
  const orders = productService.getOrdersBySeller(user.id)

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const activeProducts = products.filter((p) => p.isActive).length
  const pendingOrders = orders.filter((o) => o.status === "pending" || o.status === "confirmed").length

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
      description: `${activeProducts} active`,
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingCart,
      description: `${pendingOrders} pending`,
    },
    {
      title: "Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      description: "This month",
    },
    {
      title: "Growth",
      value: "+12.5%",
      icon: TrendingUp,
      description: "vs last month",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="animate-fade-in-up">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
