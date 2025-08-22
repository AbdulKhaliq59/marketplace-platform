"use client"

import { useState, useEffect } from "react"
import { MarketplaceHeader } from "@/components/marketplace/marketplace-header"
import { EnhancedHeroSection } from "@/components/marketplace/enhanced-hero-section"
import { CategoryFilter } from "@/components/marketplace/category-filter"
import { AnimatedProductCard } from "@/components/marketplace/animated-product-card"
import { CartSidebar } from "@/components/cart/cart-sidebar"
import { mockProducts, type Product } from "@/lib/products"
import { cartService } from "@/lib/cart"
import { useToast } from "@/hooks/use-toast"
import { Package } from "lucide-react"

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBusinessTypes, setSelectedBusinessTypes] = useState<string[]>([])
  const [cartItemCount, setCartItemCount] = useState(0)
  const [showHero, setShowHero] = useState(true)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { toast } = useToast()

  // Update cart count on mount
  useEffect(() => {
    const cart = cartService.getCart()
    setCartItemCount(cart.itemCount)
  }, [])

  const updateCartCount = () => {
    const cart = cartService.getCart()
    setCartItemCount(cart.itemCount)
  }

  // Filter products based on search and filters
  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sellerName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)

    const matchesBusinessType =
      selectedBusinessTypes.length === 0 || selectedBusinessTypes.includes(product.businessType)

    return matchesSearch && matchesCategory && matchesBusinessType && product.isActive
  })

  const handleAddToCart = (product: Product) => {
    if (product.stock > 0) {
      cartService.addItem(
        product.id,
        product.name,
        product.price,
        product.image,
        product.sellerId,
        product.sellerName,
        product.stock,
      )

      updateCartCount()

      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      })
    }
  }

  const handleCategoryClick = (businessType: string) => {
    setSelectedBusinessTypes([businessType])
    setShowHero(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (term.length > 0) {
      setShowHero(false)
    }
  }

  const hasActiveFilters = searchTerm.length > 0 || selectedCategories.length > 0 || selectedBusinessTypes.length > 0

  return (
    <div className="min-h-screen">
      <MarketplaceHeader
        searchTerm={searchTerm}
        onSearchChange={handleSearch}
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="container mx-auto px-4 py-6">
        {/* Enhanced Hero Section - only show when no active filters */}
        {showHero && !hasActiveFilters && (
          <div className="mb-8">
            <EnhancedHeroSection onCategoryClick={handleCategoryClick} />
          </div>
        )}

        {/* Main Content */}
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="w-64 shrink-0">
            <CategoryFilter
              selectedCategories={selectedCategories}
              selectedBusinessTypes={selectedBusinessTypes}
              onCategoryChange={setSelectedCategories}
              onBusinessTypeChange={setSelectedBusinessTypes}
            />
          </aside>

          {/* Products */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{hasActiveFilters ? "Search Results" : "All Products"}</h2>
                <p className="text-muted-foreground">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
                </p>
              </div>
            </div>

            {/* Enhanced Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product, index) => (
                  <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <AnimatedProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                      onViewDetails={(product) => {
                        console.log("View details for:", product.name)
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onOpenChange={setIsCartOpen} onCartUpdate={updateCartCount} />
    </div>
  )
}
