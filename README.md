# E-Commerce Website

A full-stack e-commerce application built with Next.js, Prisma, PostgreSQL, and NextAuth.js.

## Features

- **User Authentication**: Sign up, sign in, and role-based access control
- **Product Management**: Browse products with advanced filtering and search
- **Shopping Cart**: Add items to cart and manage quantities
- **Order Management**: Place orders and track order status
- **Admin Dashboard**: Manage products, orders, and categories
- **Responsive Design**: Mobile-first design with modern UI components

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **UI Components**: shadcn/ui

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd ecommerce-app
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` with your database URL and other configuration:
\`\`\`env
DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
\`\`\`

4. Set up the database:
\`\`\`bash
# Generate Prisma client
npm run db:generate

# Push database schema
npm run db:push

# Seed the database (optional)
npm run db:seed
\`\`\`

5. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see the application.

## Database Schema

The application uses the following main entities:

- **Users**: Customer and admin accounts
- **Products**: Product catalog with categories
- **Orders**: Customer orders with items
- **Categories**: Product categorization
- **Cart**: Shopping cart functionality
- **Reviews**: Product reviews and ratings

## API Routes

### Public Routes
- `GET /api/products` - Get products with filtering
- `GET /api/categories` - Get all categories
- `POST /api/auth/register` - User registration

### Protected Routes
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order

### Admin Routes
- `POST /api/admin/products` - Create product
- `PATCH /api/orders/[id]` - Update order status

## Admin Access

To access the admin dashboard:

1. Create an account through the regular signup process
2. Update the user's role to 'ADMIN' in the database
3. Sign in and navigate to `/admin`

Default admin credentials (if using seed data):
- Email: admin@ecommerce.com
- Password: admin123

## Deployment

The application can be deployed to Vercel, Netlify, or any platform that supports Next.js.

1. Set up your production database
2. Configure environment variables in your deployment platform
3. Deploy the application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
