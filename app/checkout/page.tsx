"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { OrderConfirmation } from "@/components/checkout/order-confirmation"
import { cartService } from "@/lib/cart"
import { useAuth } from "@/components/auth/auth-provider"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function CheckoutPage() {
  const [cart, setCart] = useState({ items: [], total: 0, itemCount: 0 })
  const [isLoading, setIsLoading] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)
  const [orderData, setOrderData] = useState(null)
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const currentCart = cartService.getCart()
    if (currentCart.items.length === 0) {
      router.push("/marketplace")
      return
    }
    setCart(currentCart)
  }, [router])

  const handleOrderSubmit = async (formData: any) => {
    setIsLoading(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Generate order ID and confirmation
      const orderId = `ORD-${Date.now()}`
      const estimatedDelivery = new Date(Date.now() + 45 * 60 * 1000).toLocaleString() // 45 minutes from now

      const orderConfirmation = {
        ...formData,
        orderId,
        estimatedDelivery,
      }

      setOrderData(orderConfirmation)
      setOrderConfirmed(true)

      // Clear cart after successful order
      cartService.clearCart()

      toast({
        title: "Order placed successfully!",
        description: `Your order #${orderId} has been confirmed and will be delivered soon.`,
      })
    } catch (error) {
      toast({
        title: "Order failed",
        description: "There was an issue processing your order. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    router.push("/auth")
    return null
  }

  if (cart.items.length === 0 && !orderConfirmed) {
    return null // Will redirect to marketplace
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {!orderConfirmed ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Checkout</h1>
                <p className="text-muted-foreground">Complete your order</p>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="max-w-2xl mx-auto">
              <CheckoutForm cart={cart} onSubmit={handleOrderSubmit} isLoading={isLoading} />
            </div>
          </>
        ) : (
          <>
            {/* Header */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold">Order Confirmation</h1>
              <p className="text-muted-foreground">Your order has been successfully placed</p>
            </div>

            {/* Order Confirmation */}
            <OrderConfirmation orderData={orderData} />
          </>
        )}
      </div>
    </div>
  )
}
