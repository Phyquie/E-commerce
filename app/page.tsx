import { HeroSection } from "@/components/home/hero-section"
import { FeaturedProducts } from "@/components/home/featured-products"
import { CategoriesSection } from "@/components/home/categories-section"

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSection />
      <FeaturedProducts />
      <CategoriesSection />
    </div>
  )
}
