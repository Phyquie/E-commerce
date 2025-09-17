import { Suspense } from "react"
import { ProductFilters } from "@/components/products/product-filters"
import { ProductGrid } from "@/components/products/product-grid"
import { Skeleton } from "@/components/ui/skeleton"

// Fetch categories for filters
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

// Fetch initial products
async function getInitialProducts(searchParams: { [key: string]: string | string[] | undefined }) {
  try {
    const params = new URLSearchParams()

    // Convert searchParams to URLSearchParams
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value && typeof value === "string") {
        params.set(key, value)
      }
    })

    const response = await fetch(
      `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products?${params.toString()}`,
      {
        cache: "no-store",
      },
    )

    if (!response.ok) {
      throw new Error("Failed to fetch products")
    }

    return response.json()
  } catch (error) {
    console.error("Error fetching products:", error)
    return { products: [], pagination: null }
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const [categories, initialData] = await Promise.all([getCategories(), getInitialProducts(searchParams)])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Products</h1>
        <p className="text-muted-foreground">Discover our wide range of quality products</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Suspense
              fallback={
                <div className="space-y-4">
                  <Skeleton className="h-32 w-full" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                </div>
              }
            >
              <ProductFilters categories={categories} />
            </Suspense>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="aspect-square w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
            }
          >
            <ProductGrid initialProducts={initialData.products} initialPagination={initialData.pagination} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
