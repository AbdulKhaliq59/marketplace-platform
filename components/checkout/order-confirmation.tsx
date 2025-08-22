"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, MapPin, CreditCard } from "lucide-react"
import { useRouter } from "next/navigation"

interface OrderConfirmationProps {
  orderData: {
    orderId: string
    fullName: string
    address: string
    city: string
    zipCode: string
    phone: string
    email: string
    paymentMethod: string
    items: Array<{
      productName: string
      quantity: number
      price: number
      sellerName: string
    }>
    subtotal: number
    deliveryFee: number
    serviceFee: number
    total: number
    estimatedDelivery: string
  }
}

export function OrderConfirmation({ orderData }: OrderConfirmationProps) {
  const router = useRouter()

  const paymentMethodLabels = {
    card: "Credit/Debit Card",
    digital: "Digital Wallet",
    cash: "Cash on Delivery",
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Header */}
      <Card className="text-center">
        <CardContent className="pt-6">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-4">
            Thank you for your order. We've received your payment and are preparing your items.
          </p>
          <Badge variant="outline" className="text-sm">
            Order #{orderData.orderId}
          </Badge>
        </CardContent>
      </Card>

      {/* Order Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Order Details
          </CardTitle>
          <CardDescription>Estimated delivery: {orderData.estimatedDelivery}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {orderData.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <div>
                <p className="font-medium">{item.productName}</p>
                <p className="text-sm text-muted-foreground">
                  {item.quantity}x ${item.price.toFixed(2)} • {item.sellerName}
                </p>
              </div>
              <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${orderData.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivery Fee</span>
              <span>${orderData.deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Service Fee</span>
              <span>${orderData.serviceFee.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-medium text-lg">
              <span>Total Paid</span>
              <span>${orderData.total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Delivery Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="font-medium">{orderData.fullName}</p>
          <p className="text-sm text-muted-foreground">{orderData.phone}</p>
          <p className="text-sm text-muted-foreground">{orderData.email}</p>
          <p className="text-sm">
            {orderData.address}, {orderData.city} {orderData.zipCode}
          </p>
        </CardContent>
      </Card>

      {/* Payment Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            Payment Method: {paymentMethodLabels[orderData.paymentMethod as keyof typeof paymentMethodLabels]}
          </p>
          <Badge variant="secondary" className="mt-2">
            Payment Confirmed
          </Badge>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button onClick={() => router.push("/marketplace")} className="flex-1">
          Continue Shopping
        </Button>
        <Button variant="outline" onClick={() => router.push("/orders")} className="flex-1">
          View Orders
        </Button>
      </div>
    </div>
  )
}
