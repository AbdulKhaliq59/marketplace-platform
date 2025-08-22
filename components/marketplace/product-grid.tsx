"use client"

import { ProductCard } from "./product-card"
import type { Product } from "@/lib/products"
import { Package } from "lucide-react"

interface ProductGridProps {
  products: Product[]
  onAddToCart?: (product: Product) => void
  onViewDetails?: (product: Product) => void
  isLoading?: boolean
}

export function ProductGrid({ products, onAddToCart, onViewDetails, isLoading }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-muted rounded-lg h-64 mb-4"></div>
            <div className="space-y-2">
              <div className="bg-muted rounded h-4 w-3/4"></div>
              <div className="bg-muted rounded h-3 w-1/2"></div>
              <div className="bg-muted rounded h-6 w-1/4"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-2">No products found</h3>
        <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onViewDetails={onViewDetails} />
      ))}
    </div>
  )
}
