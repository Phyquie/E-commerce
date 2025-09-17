// prisma/seed.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seeding...");

  // Categories
  await prisma.category.createMany({
    data: [
      {
        id: "cat_electronics",
        name: "Electronics",
        description: "Electronic devices and gadgets",
        slug: "electronics",
        image: "/images/categories/electronics.jpg",
      },
      {
        id: "cat_clothing",
        name: "Clothing",
        description: "Fashion and apparel",
        slug: "clothing",
        image: "/images/categories/clothing.jpg",
      },
      {
        id: "cat_books",
        name: "Books",
        description: "Books and literature",
        slug: "books",
        image: "/images/categories/books.jpg",
      },
      {
        id: "cat_home",
        name: "Home & Garden",
        description: "Home improvement and garden supplies",
        slug: "home-garden",
        image: "/images/categories/home.jpg",
      },
      {
        id: "cat_sports",
        name: "Sports & Outdoors",
        description: "Sports equipment and outdoor gear",
        slug: "sports-outdoors",
        image: "/images/categories/sports.jpg",
      },
    ],
  });

  // Products
  await prisma.product.createMany({
    data: [
      {
        id: "prod_laptop",
        name: 'MacBook Pro 14"',
        description: "Apple MacBook Pro with M3 chip, 14-inch display",
        price: 1999.0,
        comparePrice: 2199.0,
        sku: "MBP-14-M3",
        stock: 25,
        images: ["/images/products/macbook-1.jpg", "/images/products/macbook-2.jpg"],
        isActive: true,
        isFeatured: true,
        categoryId: "cat_electronics",
      },
      {
        id: "prod_iphone",
        name: "iPhone 15 Pro",
        description: "Latest iPhone with titanium design",
        price: 999.0,
        comparePrice: 1099.0,
        sku: "IP15-PRO",
        stock: 50,
        images: ["/images/products/iphone-1.jpg", "/images/products/iphone-2.jpg"],
        isActive: true,
        isFeatured: true,
        categoryId: "cat_electronics",
      },
      {
        id: "prod_tshirt",
        name: "Premium Cotton T-Shirt",
        description: "Comfortable 100% cotton t-shirt",
        price: 29.99,
        comparePrice: 39.99,
        sku: "TSHIRT-001",
        stock: 100,
        images: ["/images/products/tshirt-1.jpg"],
        isActive: true,
        isFeatured: false,
        categoryId: "cat_clothing",
      },
      {
        id: "prod_jeans",
        name: "Classic Denim Jeans",
        description: "High-quality denim jeans",
        price: 79.99,
        comparePrice: 99.99,
        sku: "JEANS-001",
        stock: 75,
        images: ["/images/products/jeans-1.jpg"],
        isActive: true,
        isFeatured: false,
        categoryId: "cat_clothing",
      },
      {
        id: "prod_novel",
        name: "The Great Adventure",
        description: "Bestselling fiction novel",
        price: 14.99,
        comparePrice: 19.99,
        sku: "BOOK-001",
        stock: 200,
        images: ["/images/products/book-1.jpg"],
        isActive: true,
        isFeatured: false,
        categoryId: "cat_books",
      },
    ],
  });

  // Users
  await prisma.user.createMany({
    data: [
      {
        id: "user_admin",
        email: "admin@ecommerce.com",
        name: "Admin User",
        password:
          "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // bcrypt hash for admin123
        role: "ADMIN",
      },
      {
        id: "user_customer",
        email: "customer@example.com",
        name: "John Doe",
        password:
          "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // bcrypt hash for customer123
        role: "USER",
      },
    ],
  });

  console.log("✅ Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
