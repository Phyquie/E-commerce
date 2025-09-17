import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Latest gadgets and devices",
    image: "/electronics-devices.jpg",
    productCount: 1250,
  },
  {
    id: "clothing",
    name: "Clothing",
    description: "Fashion for every occasion",
    image: "/diverse-fashion-collection.png",
    productCount: 2100,
  },
  {
    id: "books",
    name: "Books",
    description: "Knowledge and entertainment",
    image: "/books-literature.jpg",
    productCount: 850,
  },
  {
    id: "home",
    name: "Home & Garden",
    description: "Everything for your home",
    image: "/lush-home-garden.png",
    productCount: 1680,
  },
  {
    id: "sports",
    name: "Sports & Outdoors",
    description: "Gear for active lifestyle",
    image: "/sports-outdoor.jpg",
    productCount: 920,
  },
  {
    id: "beauty",
    name: "Beauty & Health",
    description: "Look and feel your best",
    image: "/beauty-health.jpg",
    productCount: 750,
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Shop by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our wide range of categories to find exactly what you're looking for
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground mb-3">{category.description}</p>
                  <p className="text-sm font-medium text-primary">{category.productCount.toLocaleString()} products</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
