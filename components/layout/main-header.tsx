"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ShoppingCart, User, Store, BarChart3 } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { useToast } from "@/hooks/use-toast"

export function MainHeader() {
  const { user, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ]

  const getDashboardLink = () => {
    if (!user) return "/auth"
    switch (user.role) {
      case "seller":
        return "/seller/dashboard"
      case "admin":
        return "/admin/dashboard"
      default:
        return "/marketplace"
    }
  }

  const getDashboardIcon = () => {
    if (!user) return <User className="h-4 w-4" />
    switch (user.role) {
      case "seller":
        return <Store className="h-4 w-4" />
      case "admin":
        return <BarChart3 className="h-4 w-4" />
      default:
        return <ShoppingCart className="h-4 w-4" />
    }
  }

  const getDashboardText = () => {
    if (!user) return "Sign In"
    switch (user.role) {
      case "seller":
        return "Seller Dashboard"
      case "admin":
        return "Admin Dashboard"
      default:
        return "Shop Now"
    }
  }

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out successfully",
      description: "You have been safely logged out of your account.",
    })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Store className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">FoodMarket</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <ModeToggle />

          {user && user.role === "customer" && (
            <Link href="/marketplace">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Shop
              </Button>
            </Link>
          )}

          <Link href={getDashboardLink()}>
            <Button variant="default" size="sm">
              {getDashboardIcon()}
              <span className="ml-2 hidden sm:inline">{getDashboardText()}</span>
            </Button>
          </Link>

          {user && (
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          )}

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col space-y-4 mt-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm font-medium transition-colors hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                {user && (
                  <Button
                    variant="ghost"
                    className="justify-start"
                    onClick={() => {
                      setIsOpen(false)
                      handleLogout()
                    }}
                  >
                    Logout
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
