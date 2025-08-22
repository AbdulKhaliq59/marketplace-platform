import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Store, ShoppingBag } from "lucide-react"
import Link from "next/link"

export function CtaSection() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Customers */}
          <Card className="hover-lift transition-all duration-300 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-8 text-center">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Start Shopping</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Discover amazing products from local businesses. Fresh food, artisanal coffee, and unique items
                delivered to your door.
              </p>
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto">
                  Browse Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* For Sellers */}
          <Card className="hover-lift transition-all duration-300 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
            <CardContent className="p-8 text-center">
              <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <Store className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Sell Your Products</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Join our marketplace and reach more customers. Easy setup, powerful tools, and dedicated support for
                your business.
              </p>
              <Link href="/auth">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Become a Seller
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
