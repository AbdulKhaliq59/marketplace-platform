"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Store, Users, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth/auth-provider"

export function HeroSection() {
  const { user } = useAuth()

  const getCtaLink = () => {
    if (!user) return "/auth"
    return user.role === "seller" ? "/seller/dashboard" : "/products"
  }

  const getCtaText = () => {
    if (!user) return "Get Started"
    return user.role === "seller" ? "Go to Dashboard" : "Shop Now"
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 sm:py-32">
      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-muted-foreground ring-1 ring-border hover:ring-primary/20 transition-colors">
              Connecting local businesses with customers.{" "}
              <Link href="/about" className="font-semibold text-primary">
                <span className="absolute inset-0" aria-hidden="true" />
                Learn more <ArrowRight className="inline h-3 w-3" />
              </Link>
            </div>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl animate-fade-in-up">
            Your Local Food
            <span className="text-primary"> Marketplace</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground animate-fade-in-up stagger-1">
            Connect with local coffee shops, restaurants, and grocery stores. Discover fresh products, support local
            businesses, and enjoy convenient delivery.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6 animate-fade-in-up stagger-2">
            <Link href={getCtaLink()}>
              <Button size="lg" className="px-8">
                {getCtaText()}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" size="lg" className="px-8 bg-transparent">
                Browse Products
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 animate-fade-in-up stagger-3">
            <div className="text-center">
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Local Businesses</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Support coffee shops, restaurants, and grocery stores in your area
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <ShoppingBag className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold">Fresh Products</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Discover fresh, quality products from trusted local vendors
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Community</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Join a community that values local commerce and sustainability
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
