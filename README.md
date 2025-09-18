# Revi Marketplace - POS Product Selection System

A modern, responsive product selection interface designed for POS systems, kiosks, and online ordering platforms. Built with React, TypeScript, and Vite for optimal performance and user experience.

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm, yarn, or pnpm

### Running the Application

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` to view the application

4. **Build for production:**

   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

The application will automatically reload when you make changes to the source files.

## 🚀 Features

### Core Functionality

- **Product Browsing**: Paginated product display with 20 items per page
- **Search**: Real-time product search with debounced input
- **Category Filtering**: Filter products by category with dropdown selection
- **Shopping Cart**: Add/remove items with quantity management
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Technical Features

- **TypeScript**: Full type safety and better development experience
- **Error Handling**: Comprehensive error boundaries and API error handling
- **Loading States**: User-friendly loading indicators
- **State Management**: Custom hooks for cart and debounced search
- **API Integration**: RESTful API integration with DummyJSON

## 🛠️ Technical Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Lucide React
- **API**: DummyJSON for product data
- **State Management**: React hooks (useState, useCallback, custom hooks)

## 📦 Installation

The application is already set up and ready to run. Follow the [Quick Start](#-quick-start) section above to get started immediately.

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── ProductCard.tsx   # Individual product display
│   ├── Cart.tsx          # Shopping cart component
│   ├── ProductSelection.tsx # Main product selection interface
│   ├── LoadingSpinner.tsx # Loading state component
│   └── ErrorBoundary.tsx # Error handling component
├── hooks/                # Custom React hooks
│   ├── useCart.ts        # Cart state management
│   └── useDebounce.ts    # Debounced search functionality
├── services/             # API services
│   └── api.ts            # Product API integration
├── types/                # TypeScript type definitions
│   └── product.ts        # Product and cart interfaces
├── App.tsx               # Main application component
├── App.css               # Application styles
├── main.tsx              # Application entry point
└── index.css             # Global styles
```

## 🎯 API Endpoints

The application integrates with the following DummyJSON endpoints:

- `GET /products` - Get paginated products
- `GET /products/search?q={query}` - Search products
- `GET /products/categories` - Get all categories
- `GET /products/category/{category}` - Filter by category

All endpoints support pagination with `limit` and `skip` parameters.

## 🎨 Design Features

### POS/Kiosk Optimized

- **Large Touch Targets**: Buttons and interactive elements sized for touch
- **High Contrast**: Clear visual hierarchy and readable text
- **Grid Layout**: Efficient product display with proper spacing
- **Floating Cart**: Always accessible cart toggle with item count

### User Experience

- **Loading States**: Smooth loading indicators during API calls
- **Error Handling**: Graceful error messages and retry options
- **Empty States**: Helpful messages when no products are found
- **Responsive**: Works seamlessly across all device sizes

## 🔧 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint to check for code issues

## 🚀 Deployment

The application is production-ready and can be deployed to any static hosting service:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 🎯 Business Use Cases

This product selection interface is designed for:

- **POS Systems**: In-store point of sale terminals
- **Self-Service Kiosks**: Customer-facing ordering stations
- **Online Ordering**: Web-based product selection
- **Tablet Applications**: Mobile ordering solutions

## 🔮 Future Enhancements

Potential features for future development:

- **User Authentication**: Customer login and order history
- **Payment Integration**: Checkout and payment processing
- **Inventory Management**: Real-time stock updates
- **Order Management**: Order tracking and status updates
- **Analytics**: Sales reporting and customer insights
- **Multi-language Support**: Internationalization
- **Accessibility**: Enhanced accessibility features

## 📄 License

This project is part of the Revi Marketplace system and is proprietary software.
