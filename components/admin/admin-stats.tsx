"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Users, Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react"
import type { AdminStats } from "@/lib/admin"
import { useToast } from "@/hooks/use-toast"
import { useEffect } from "react"

interface AdminStatsProps {
  stats: AdminStats
}

export function AdminStatsCards({ stats }: AdminStatsProps) {
  const { toast } = useToast()

  useEffect(() => {
    toast({
      title: "Welcome to Admin Dashboard",
      description: "Here's your platform overview and key metrics.",
    })
  }, [toast])

  const statCards = [
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: "+12.5%",
      changeType: "positive" as const,
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
      change: "+8.2%",
      changeType: "positive" as const,
    },
    {
      title: "Active Products",
      value: stats.totalProducts.toString(),
      icon: Package,
      change: "+15.3%",
      changeType: "positive" as const,
    },
    {
      title: "Total Users",
      value: (stats.totalSellers + stats.totalCustomers).toString(),
      icon: Users,
      change: "+5.7%",
      changeType: "positive" as const,
    },
    {
      title: "Active Sellers",
      value: stats.totalSellers.toString(),
      icon: BarChart3,
      change: "+3.1%",
      changeType: "positive" as const,
    },
    {
      title: "Customers",
      value: stats.totalCustomers.toString(),
      icon: TrendingUp,
      change: "+7.4%",
      changeType: "positive" as const,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {statCards.map((stat) => (
        <Card key={stat.title} className="hover-lift transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>{stat.change}</span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
