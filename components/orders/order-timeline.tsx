"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Package, Truck, MapPin } from "lucide-react"
import type { Order } from "@/lib/products"

interface OrderTimelineProps {
  order: Order
}

const timelineSteps = [
  {
    status: "pending",
    label: "Order Placed",
    description: "Your order has been received",
    icon: Clock,
  },
  {
    status: "confirmed",
    label: "Order Confirmed",
    description: "Seller has confirmed your order",
    icon: CheckCircle,
  },
  {
    status: "preparing",
    label: "Preparing",
    description: "Your order is being prepared",
    icon: Package,
  },
  {
    status: "ready",
    label: "Ready for Pickup/Delivery",
    description: "Your order is ready",
    icon: Truck,
  },
  {
    status: "delivered",
    label: "Delivered",
    description: "Order has been delivered",
    icon: MapPin,
  },
]

export function OrderTimeline({ order }: OrderTimelineProps) {
  const currentStepIndex = timelineSteps.findIndex((step) => step.status === order.status)
  const isCancelled = order.status === "cancelled"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Order Timeline
          {isCancelled && <Badge variant="destructive">Cancelled</Badge>}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {timelineSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex && !isCancelled
            const isCurrent = index === currentStepIndex && !isCancelled
            const isPending = index > currentStepIndex || isCancelled

            return (
              <div key={step.status} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                      isCompleted
                        ? "bg-primary border-primary text-primary-foreground"
                        : isCurrent
                          ? "bg-background border-primary text-primary"
                          : "bg-background border-muted-foreground text-muted-foreground"
                    }`}
                  >
                    <step.icon className="h-4 w-4" />
                  </div>
                  {index < timelineSteps.length - 1 && (
                    <div className={`w-0.5 h-8 mt-2 ${isCompleted ? "bg-primary" : "bg-muted-foreground/30"}`} />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h4
                    className={`font-medium ${
                      isCompleted ? "text-foreground" : isPending ? "text-muted-foreground" : "text-primary"
                    }`}
                  >
                    {step.label}
                  </h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {isCurrent && (
                    <p className="text-xs text-primary mt-1">Updated {new Date(order.updatedAt).toLocaleString()}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
