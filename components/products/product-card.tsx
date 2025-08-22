"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Store, Star } from "lucide-react"
import type { Product } from "@/lib/products"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/lib/cart"
import { useToast } from "@/hooks/use-toast"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      sellerId: product.sellerId,
      sellerName: product.sellerName,
    })

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  const getBusinessTypeLabel = (type: string) => {
    switch (type) {
      case "coffee_shop":
        return "Coffee Shop"
      case "restaurant":
        return "Restaurant"
      case "grocery_store":
        return "Grocery Store"
      default:
        return type
    }
  }

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="hover-lift transition-all duration-300 h-full">
        <CardContent className="p-0">
          <div className="relative">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              width={400}
              height={250}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <Badge className="absolute top-2 right-2 bg-background/90 text-foreground">
              {getBusinessTypeLabel(product.businessType)}
            </Badge>
            {product.stock < 10 && (
              <Badge variant="destructive" className="absolute top-2 left-2">
                Low Stock
              </Badge>
            )}
          </div>

          <div className="p-4 space-y-3">
            <div className="space-y-1">
              <h3 className="font-semibold line-clamp-1">{product.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Store className="h-4 w-4" />
              <span>{product.sellerName}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">4.5</span>
              </div>
              <Badge variant="secondary">{product.category}</Badge>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
              <Button size="sm" onClick={handleAddToCart} className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
