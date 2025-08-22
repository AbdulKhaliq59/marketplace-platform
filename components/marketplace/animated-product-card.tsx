"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Product } from "@/lib/products"
import { ShoppingCart, Star, Heart } from "lucide-react"
import Image from "next/image"

interface AnimatedProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  onViewDetails?: (product: Product) => void
}

const businessTypeLabels = {
  coffee_shop: "Coffee Shop",
  restaurant: "Restaurant",
  grocery_store: "Grocery Store",
}

export function AnimatedProductCard({ product, onAddToCart, onViewDetails }: AnimatedProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="group hover:shadow-2xl transition-all duration-500 animate-fade-in-up cursor-pointer overflow-hidden border-0 bg-card/50 backdrop-blur-sm"
      onClick={() => onViewDetails?.(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="pb-3">
        <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg?height=200&width=300&query=food"}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 ${
              isHovered ? "scale-110 brightness-110" : "scale-100"
            }`}
          />

          {/* Floating badges */}
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {product.stock <= 5 && product.stock > 0 && (
              <Badge className="bg-orange-500 animate-pulse">Low Stock</Badge>
            )}
            {product.stock === 0 && <Badge className="bg-red-500">Out of Stock</Badge>}
          </div>

          {/* Like button */}
          <Button
            variant="ghost"
            size="sm"
            className={`absolute top-2 left-2 w-8 h-8 p-0 rounded-full bg-white/80 backdrop-blur-sm transition-all duration-300 ${
              isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
            onClick={(e) => {
              e.stopPropagation()
              setIsLiked(!isLiked)
            }}
          >
            <Heart className={`h-4 w-4 transition-colors ${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
          </Button>

          {/* Hover overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute bottom-4 left-4 right-4">
              <Button
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onAddToCart?.(product)
                }}
                disabled={product.stock === 0}
                className="w-full bg-white text-black hover:bg-white/90 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Quick Add
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <CardTitle
            className={`text-lg line-clamp-1 transition-colors duration-300 ${isHovered ? "text-primary" : ""}`}
          >
            {product.name}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-sm">{product.description}</CardDescription>
        </div>

        {/* Seller Info with animation */}
        <div
          className={`flex items-center gap-2 text-sm text-muted-foreground transition-transform duration-300 ${
            isHovered ? "translate-x-1" : ""
          }`}
        >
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
          <Badge variant="secondary" className={`transition-all duration-300 ${isHovered ? "scale-105" : ""}`}>
            {product.category}
          </Badge>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>4.5</span>
            <span className="text-muted-foreground">(24)</span>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span
              className={`text-2xl font-bold text-primary transition-all duration-300 ${isHovered ? "scale-110" : ""}`}
            >
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">Stock: {product.stock}</span>
          </div>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart?.(product)
            }}
            disabled={product.stock === 0}
            className={`shrink-0 transition-all duration-300 ${isHovered ? "scale-105 shadow-lg" : ""}`}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
