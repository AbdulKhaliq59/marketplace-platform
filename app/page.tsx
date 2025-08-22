import { MainHeader } from "@/components/layout/main-header"
import { HeroSection } from "@/components/landing/hero-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { CtaSection } from "@/components/landing/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <MainHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CtaSection />
      </main>
      <footer className="border-t py-8 bg-muted/30">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; 2024 FoodMarket. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
