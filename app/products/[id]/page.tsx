import { notFound } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, ShoppingCart, Heart, Share2 } from "lucide-react"

// Mock product data - will be replaced with real database query
const getProduct = async (id: string) => {
  const products = {
    prod_laptop: {
      id: "prod_laptop",
      name: 'MacBook Pro 14"',
      description:
        "The MacBook Pro 14-inch with M3 chip is a powerhouse designed for professionals who demand the best. With its stunning Liquid Retina XDR display, incredible performance, and all-day battery life, it's perfect for everything from video editing to software development.",
      price: 1999,
      comparePrice: 2199,
      sku: "MBP-14-M3",
      stock: 25,
      images: ["/macbook-pro-laptop.png", "/macbook-pro-side-view.jpg", "/macbook-pro-keyboard.png"],
      category: { name: "Electronics", slug: "electronics" },
      isFeatured: true,
      isActive: true,
      weight: 3.5,
      dimensions: "31.26 x 22.12 x 1.55 cm",
    },
  }

  return products[id as keyof typeof products] || null
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg border">
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.images.slice(1).map((image, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-lg border cursor-pointer hover:opacity-75 transition-opacity"
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} view ${index + 2}`}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-2">
              {product.category.name}
            </Badge>
            <h1 className="text-3xl font-bold text-balance">{product.name}</h1>
            <div className="flex items-center space-x-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-muted-foreground ml-2">(4.5) • 128 reviews</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.comparePrice && (
              <>
                <span className="text-2xl text-muted-foreground line-through">${product.comparePrice.toFixed(2)}</span>
                <Badge className="bg-destructive">Save {discount}%</Badge>
              </>
            )}
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>

          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">SKU:</span>
                  <span className="ml-2 text-muted-foreground">{product.sku}</span>
                </div>
                <div>
                  <span className="font-medium">Stock:</span>
                  <span className="ml-2 text-muted-foreground">{product.stock} available</span>
                </div>
                <div>
                  <span className="font-medium">Weight:</span>
                  <span className="ml-2 text-muted-foreground">{product.weight} lbs</span>
                </div>
                <div>
                  <span className="font-medium">Dimensions:</span>
                  <span className="ml-2 text-muted-foreground">{product.dimensions}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="flex space-x-4">
              <Button size="lg" className="flex-1">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <Button variant="outline" size="lg" className="w-full bg-transparent">
              Buy Now
            </Button>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Product Features</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• M3 chip for incredible performance</li>
              <li>• 14-inch Liquid Retina XDR display</li>
              <li>• Up to 22 hours of battery life</li>
              <li>• Advanced camera and audio</li>
              <li>• Multiple ports for connectivity</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
