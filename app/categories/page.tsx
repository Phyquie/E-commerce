import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

// Fetch categories
async function getCategories() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/categories`, {
      cache: "no-store",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch categories")
    }
    return response.json()
  } catch (error) {
    console.error("Error fetching categories:", error)
    return []
  }
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Categories</h1>
        <p className="text-muted-foreground">Browse products by category</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category: any) => (
          <Link key={category.id} href={`/products?category=${category.slug}`}>
            <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg?height=200&width=300&query=category"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-muted-foreground mb-3">{category.description}</p>
                <p className="text-sm font-medium text-primary">{category.productCount} products</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
