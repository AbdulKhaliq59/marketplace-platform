"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"
import { productService } from "@/lib/products"

interface ProductFiltersProps {
  onSearch: (query: string) => void
  onCategoryFilter: (category: string | null) => void
  selectedCategory: string | null
}

export function ProductFilters({ onSearch, onCategoryFilter, selectedCategory }: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const categories = productService.getCategories()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleCategoryClick = (category: string) => {
    if (selectedCategory === category) {
      onCategoryFilter(null)
    } else {
      onCategoryFilter(category)
    }
  }

  return (
    <div className="space-y-6">
      {/* Search */}
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-4"
        />
        <Button type="submit" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
          Search
        </Button>
      </form>

      {/* Category Filters */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <span className="font-medium">Categories</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "secondary"}
              className="cursor-pointer hover:bg-primary/80 transition-colors"
              onClick={() => handleCategoryClick(category)}
            >
              {category}
              {selectedCategory === category && <X className="ml-1 h-3 w-3" />}
            </Badge>
          ))}
        </div>
        {selectedCategory && (
          <Button variant="ghost" size="sm" onClick={() => onCategoryFilter(null)} className="text-xs">
            Clear filters
          </Button>
        )}
      </div>
    </div>
  )
}
