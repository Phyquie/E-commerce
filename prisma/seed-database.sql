-- Create initial categories
INSERT INTO categories (id, name, description, slug, image, created_at, updated_at) VALUES
('cat_electronics', 'Electronics', 'Electronic devices and gadgets', 'electronics', '/images/categories/electronics.jpg', NOW(), NOW()),
('cat_clothing', 'Clothing', 'Fashion and apparel', 'clothing', '/images/categories/clothing.jpg', NOW(), NOW()),
('cat_books', 'Books', 'Books and literature', 'books', '/images/categories/books.jpg', NOW(), NOW()),
('cat_home', 'Home & Garden', 'Home improvement and garden supplies', 'home-garden', '/images/categories/home.jpg', NOW(), NOW()),
('cat_sports', 'Sports & Outdoors', 'Sports equipment and outdoor gear', 'sports-outdoors', '/images/categories/sports.jpg', NOW(), NOW());

-- Create sample products
INSERT INTO products (id, name, description, price, compare_price, sku, stock, images, is_active, is_featured, category_id, created_at, updated_at) VALUES
('prod_laptop', 'MacBook Pro 14"', 'Apple MacBook Pro with M3 chip, 14-inch display', 1999.00, 2199.00, 'MBP-14-M3', 25, ARRAY['/images/products/macbook-1.jpg', '/images/products/macbook-2.jpg'], true, true, 'cat_electronics', NOW(), NOW()),
('prod_iphone', 'iPhone 15 Pro', 'Latest iPhone with titanium design', 999.00, 1099.00, 'IP15-PRO', 50, ARRAY['/images/products/iphone-1.jpg', '/images/products/iphone-2.jpg'], true, true, 'cat_electronics', NOW(), NOW()),
('prod_tshirt', 'Premium Cotton T-Shirt', 'Comfortable 100% cotton t-shirt', 29.99, 39.99, 'TSHIRT-001', 100, ARRAY['/images/products/tshirt-1.jpg'], true, false, 'cat_clothing', NOW(), NOW()),
('prod_jeans', 'Classic Denim Jeans', 'High-quality denim jeans', 79.99, 99.99, 'JEANS-001', 75, ARRAY['/images/products/jeans-1.jpg'], true, false, 'cat_clothing', NOW(), NOW()),
('prod_novel', 'The Great Adventure', 'Bestselling fiction novel', 14.99, 19.99, 'BOOK-001', 200, ARRAY['/images/products/book-1.jpg'], true, false, 'cat_books', NOW(), NOW());

-- Create admin user (password: admin123)
INSERT INTO users (id, email, name, password, role, created_at, updated_at) VALUES
('user_admin', 'admin@ecommerce.com', 'Admin User', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN', NOW(), NOW());

-- Create sample customer (password: customer123)
INSERT INTO users (id, email, name, password, role, created_at, updated_at) VALUES
('user_customer', 'customer@example.com', 'John Doe', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'USER', NOW(), NOW());
