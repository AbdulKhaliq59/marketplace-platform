"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Coffee, UtensilsCrossed, ShoppingBasket, X } from "lucide-react"

interface CategoryFilterProps {
  selectedCategories: string[]
  selectedBusinessTypes: string[]
  onCategoryChange: (categories: string[]) => void
  onBusinessTypeChange: (types: string[]) => void
}

const businessTypes = [
  { id: "coffee_shop", label: "Coffee Shops", icon: Coffee },
  { id: "restaurant", label: "Restaurants", icon: UtensilsCrossed },
  { id: "grocery_store", label: "Grocery Stores", icon: ShoppingBasket },
]

const categories = [
  "Coffee",
  "Tea",
  "Pastry",
  "Sandwich",
  "Snacks",
  "Appetizer",
  "Main Course",
  "Dessert",
  "Beverage",
  "Side Dish",
  "Fruits",
  "Vegetables",
  "Dairy",
  "Meat",
  "Bakery",
  "Pantry",
]

export function CategoryFilter({
  selectedCategories,
  selectedBusinessTypes,
  onCategoryChange,
  onBusinessTypeChange,
}: CategoryFilterProps) {
  const toggleBusinessType = (type: string) => {
    if (selectedBusinessTypes.includes(type)) {
      onBusinessTypeChange(selectedBusinessTypes.filter((t) => t !== type))
    } else {
      onBusinessTypeChange([...selectedBusinessTypes, type])
    }
  }

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter((c) => c !== category))
    } else {
      onCategoryChange([...selectedCategories, category])
    }
  }

  const clearAllFilters = () => {
    onCategoryChange([])
    onBusinessTypeChange([])
  }

  const hasActiveFilters = selectedCategories.length > 0 || selectedBusinessTypes.length > 0

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {hasActiveFilters && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Active Filters</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <X className="h-4 w-4 mr-1" />
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {selectedBusinessTypes.map((type) => {
                const businessType = businessTypes.find((bt) => bt.id === type)
                return (
                  <Badge
                    key={type}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => toggleBusinessType(type)}
                  >
                    {businessType?.label}
                    <X className="h-3 w-3 ml-1" />
                  </Badge>
                )
              })}
              {selectedCategories.map((category) => (
                <Badge
                  key={category}
                  variant="outline"
                  className="cursor-pointer"
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                  <X className="h-3 w-3 ml-1" />
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Business Types */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Store Types</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {businessTypes.map((type) => {
            const isSelected = selectedBusinessTypes.includes(type.id)
            return (
              <Button
                key={type.id}
                variant={isSelected ? "default" : "outline"}
                size="sm"
                className="w-full justify-start"
                onClick={() => toggleBusinessType(type.id)}
              >
                <type.icon className="h-4 w-4 mr-2" />
                {type.label}
              </Button>
            )
          })}
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategories.includes(category)
              return (
                <Button
                  key={category}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
