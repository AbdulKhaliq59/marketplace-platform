import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, CreditCard, Truck, Shield, Clock, Star, MapPin, Smartphone } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Easy Shopping",
      description: "Browse products from multiple vendors in one place with advanced filtering and search.",
      badge: "Customer",
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: "Secure Payments",
      description: "Multiple payment options with secure processing and buyer protection.",
      badge: "Secure",
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Fast Delivery",
      description: "Quick delivery from local businesses with real-time order tracking.",
      badge: "Fast",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Seller Protection",
      description: "Comprehensive tools for sellers to manage inventory, orders, and customer relationships.",
      badge: "Seller",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Real-time Updates",
      description: "Live inventory updates and instant notifications for orders and deliveries.",
      badge: "Live",
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Quality Assurance",
      description: "Rating and review system to ensure quality products and services.",
      badge: "Quality",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Local Focus",
      description: "Discover businesses in your neighborhood and support your local economy.",
      badge: "Local",
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile Friendly",
      description: "Optimized experience across all devices with responsive design.",
      badge: "Mobile",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Everything You Need</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive platform designed for both customers and sellers, with all the features you need for
            successful local commerce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="hover-lift transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {feature.icon}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
