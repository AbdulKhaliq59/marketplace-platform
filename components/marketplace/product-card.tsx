"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Product } from "@/lib/products"
import { ShoppingCart, Star } from "lucide-react"
import Image from "next/image"

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  onViewDetails?: (product: Product) => void
}

const businessTypeLabels = {
  coffee_shop: "Coffee Shop",
  restaurant: "Restaurant",
  grocery_store: "Grocery Store",
}

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  return (
    <Card
      className="group hover:shadow-lg transition-all duration-300 animate-fade-in-up cursor-pointer"
      onClick={() => onViewDetails?.(product)}
    >
      <CardHeader className="pb-3">
        <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg?height=200&width=300&query=food"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.stock <= 5 && product.stock > 0 && (
            <Badge className="absolute top-2 right-2 bg-orange-500">Low Stock</Badge>
          )}
          {product.stock === 0 && <Badge className="absolute top-2 right-2 bg-red-500">Out of Stock</Badge>}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm">{product.description}</CardDescription>
        </div>

        {/* Seller Info */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Avatar className="h-5 w-5">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="text-xs">{product.sellerName.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="truncate">{product.sellerName}</span>
          <Badge variant="outline" className="text-xs">
            {businessTypeLabels[product.businessType]}
          </Badge>
        </div>

        {/* Category and Rating */}
        <div className="flex items-center justify-between">
          <Badge variant="secondary">{product.category}</Badge>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>4.5</span>
            <span className="text-muted-foreground">(24)</span>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
            <span className="text-xs text-muted-foreground">Stock: {product.stock}</span>
          </div>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart?.(product)
            }}
            disabled={product.stock === 0}
            className="shrink-0"
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
