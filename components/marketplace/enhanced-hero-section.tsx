"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FloatingFoodItems } from "@/components/3d/floating-food-items"
import { ProductShowcase3D } from "@/components/3d/product-showcase-3d"
import { ArrowRight, Coffee, UtensilsCrossed, ShoppingBasket, Sparkles } from "lucide-react"

interface EnhancedHeroSectionProps {
  onCategoryClick?: (businessType: string) => void
}

const featuredCategories = [
  {
    id: "coffee_shop",
    title: "Coffee & Cafes",
    description: "Fresh brews and artisan pastries",
    icon: Coffee,
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
    color: "bg-amber-500",
  },
  {
    id: "restaurant",
    title: "Restaurants",
    description: "Delicious meals from local chefs",
    icon: UtensilsCrossed,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
    color: "bg-red-500",
  },
  {
    id: "grocery_store",
    title: "Fresh Groceries",
    description: "Quality ingredients delivered fresh",
    icon: ShoppingBasket,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop",
    color: "bg-green-500",
  },
]

const featured3DProducts = [
  { name: "Premium Coffee", price: 24.99, category: "Coffee", color: "#8B4513" },
  { name: "Fresh Croissant", price: 3.5, category: "Pastry", color: "#DAA520" },
  { name: "Organic Salad", price: 12.99, category: "Healthy", color: "#228B22" },
  { name: "Artisan Pizza", price: 18.99, category: "Italian", color: "#DC143C" },
]

export function EnhancedHeroSection({ onCategoryClick }: EnhancedHeroSectionProps) {
  return (
    <div className="space-y-8">
      {/* Main Hero with 3D Background */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 text-white min-h-[400px]">
        {/* 3D Floating Elements */}
        <FloatingFoodItems />

        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-4 bg-white/20 text-white animate-fade-in-up">
            <Sparkles className="w-3 h-3 mr-1" />
            New 3D Experience
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Discover Local Food & Groceries
          </h1>
          <p className="text-lg text-white/90 mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Support local businesses while enjoying fresh food, artisan coffee, and quality groceries delivered right to
            your door. Experience our new 3D product showcase!
          </p>
          <Button size="lg" variant="secondary" className="group animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            Start Shopping
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/90"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop')",
          }}
        ></div>
      </div>

      {/* 3D Product Showcase */}
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Featured Products</h2>
          <p className="text-muted-foreground">Interact with our 3D product showcase</p>
        </div>
        <ProductShowcase3D products={featured3DProducts} />
      </div>

      {/* Enhanced Category Cards */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Shop by Category</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCategories.map((category, index) => (
            <Card
              key={category.id}
              className="group cursor-pointer hover:shadow-xl transition-all duration-500 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => onCategoryClick?.(category.id)}
            >
              <CardContent className="p-0">
                <div className="relative h-48">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${category.image}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${category.color} mb-2 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <category.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold group-hover:translate-x-1 transition-transform duration-300">
                      {category.title}
                    </h3>
                    <p className="text-sm text-white/90 group-hover:translate-x-1 transition-transform duration-300">
                      {category.description}
                    </p>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="secondary" size="sm" className="animate-scale-in">
                      Explore {category.title}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
