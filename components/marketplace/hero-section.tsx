"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Coffee, UtensilsCrossed, ShoppingBasket } from "lucide-react"

interface HeroSectionProps {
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

export function HeroSection({ onCategoryClick }: HeroSectionProps) {
  return (
    <div className="space-y-8">
      {/* Main Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 text-white">
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-4 bg-white/20 text-white">New Platform</Badge>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Discover Local Food & Groceries</h1>
          <p className="text-lg text-white/90 mb-6">
            Support local businesses while enjoying fresh food, artisan coffee, and quality groceries delivered right to
            your door.
          </p>
          <Button size="lg" variant="secondary" className="group">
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

      {/* Featured Categories */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Shop by Category</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCategories.map((category) => (
            <Card
              key={category.id}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden"
              onClick={() => onCategoryClick?.(category.id)}
            >
              <CardContent className="p-0">
                <div className="relative h-48">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundImage: `url('${category.image}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${category.color} mb-2`}
                    >
                      <category.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                    <p className="text-sm text-white/90">{category.description}</p>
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
