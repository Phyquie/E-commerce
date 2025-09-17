import { ProductCard } from "@/components/products/product-card"

// Mock data - will be replaced with real data from API
const featuredProducts = [
  {
    id: "prod_laptop",
    name: 'MacBook Pro 14"',
    price: 1999,
    comparePrice: 2199,
    images: ["/silver-macbook-on-desk.png"],
    category: { name: "Electronics" },
    isFeatured: true,
  },
  {
    id: "prod_iphone",
    name: "iPhone 15 Pro",
    price: 999,
    comparePrice: 1099,
    images: ["/modern-smartphone.png"],
    category: { name: "Electronics" },
    isFeatured: true,
  },
  {
    id: "prod_tshirt",
    name: "Premium Cotton T-Shirt",
    price: 29.99,
    comparePrice: 39.99,
    images: ["/cotton-tshirt.png"],
    category: { name: "Clothing" },
    isFeatured: false,
  },
  {
    id: "prod_jeans",
    name: "Classic Denim Jeans",
    price: 79.99,
    comparePrice: 99.99,
    images: ["/denim-jeans.png"],
    category: { name: "Clothing" },
    isFeatured: false,
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Products</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of the best products across all categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
