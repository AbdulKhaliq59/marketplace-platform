"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { cartService, type Cart, type CartItem } from "@/lib/cart"
import { Minus, Plus, Trash2, ShoppingCart, CreditCard } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface CartSidebarProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  onCartUpdate?: () => void
}

export function CartSidebar({ isOpen, onOpenChange, onCartUpdate }: CartSidebarProps) {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0, itemCount: 0 })
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const currentCart = cartService.getCart()
    setCart(currentCart)
  }, [isOpen])

  const updateQuantity = (productId: string, newQuantity: number) => {
    cartService.updateQuantity(productId, newQuantity)
    const updatedCart = cartService.getCart()
    setCart(updatedCart)
    onCartUpdate?.()

    if (newQuantity === 0) {
      toast({
        title: "Item removed",
        description: "Item has been removed from your cart.",
      })
    }
  }

  const removeItem = (productId: string) => {
    const item = cart.items.find((i) => i.productId === productId)
    cartService.removeItem(productId)
    const updatedCart = cartService.getCart()
    setCart(updatedCart)
    onCartUpdate?.()

    if (item) {
      toast({
        title: "Item removed",
        description: `${item.productName} has been removed from your cart.`,
      })
    }
  }

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart before checkout.",
        variant: "destructive",
      })
      return
    }

    onOpenChange(false)
    router.push("/checkout")
  }

  const groupedItems = cart.items.reduce(
    (groups, item) => {
      if (!groups[item.sellerId]) {
        groups[item.sellerId] = {
          sellerName: item.sellerName,
          items: [],
          total: 0,
        }
      }
      groups[item.sellerId].items.push(item)
      groups[item.sellerId].total += item.price * item.quantity
      return groups
    },
    {} as Record<string, { sellerName: string; items: CartItem[]; total: number }>,
  )

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Shopping Cart
            {cart.itemCount > 0 && <Badge variant="secondary">{cart.itemCount}</Badge>}
          </SheetTitle>
          <SheetDescription>Review your items before checkout</SheetDescription>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-4">Add some delicious items to get started!</p>
            <Button onClick={() => onOpenChange(false)}>Continue Shopping</Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-6 py-4">
                {Object.entries(groupedItems).map(([sellerId, group]) => (
                  <div key={sellerId} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-sm">{group.sellerName}</h4>
                      <Badge variant="outline" className="text-xs">
                        ${group.total.toFixed(2)}
                      </Badge>
                    </div>
                    <div className="space-y-3">
                      {group.items.map((item) => (
                        <div
                          key={item.productId}
                          className="flex gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0">
                            <Image
                              src={item.image || "/placeholder.svg?height=64&width=64&query=food"}
                              alt={item.productName}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-sm line-clamp-1">{item.productName}</h5>
                            <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center border rounded-md">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="px-2 text-sm font-medium">{item.quantity}</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                  disabled={item.quantity >= item.maxStock}
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                                onClick={() => removeItem(item.productId)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Separator />
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Cart Summary */}
            <div className="border-t pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${cart.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Delivery Fee</span>
                  <span>$2.99</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Service Fee</span>
                  <span>$1.50</span>
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>${(cart.total + 2.99 + 1.5).toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={handleCheckout} className="w-full" size="lg">
                <CreditCard className="mr-2 h-4 w-4" />
                Proceed to Checkout
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
