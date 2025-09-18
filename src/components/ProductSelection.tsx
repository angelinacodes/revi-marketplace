import React, { useState, useEffect } from "react";
import { Product, ProductsResponse, ApiError } from "../types/product";
import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from "../services/api";
import { useCart } from "../hooks/useCart";
import { useDebounce } from "../hooks/useDebounce";
import { ProductCard } from "./ProductCard";
import { Cart } from "./Cart";
import { LoadingSpinner } from "./LoadingSpinner";
import { ToastContainer } from "./ToastContainer";
import { useToast } from "../hooks/useToast";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

const DEFAULT_PRODUCTS_PER_PAGE = 20;
const PAGINATION_OPTIONS = [10, 20, 30, 50, 100];

export const ProductSelection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryNames, setCategoryNames] = useState<{ [key: string]: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [cartOpen, setCartOpen] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_PRODUCTS_PER_PAGE);

  // Cache for API responses
  const [categoriesCache, setCategoriesCache] = useState<string[] | null>(null);
  const [productsCache, setProductsCache] = useState<
    Map<string, ProductsResponse>
  >(new Map());

  // Cache management function
  const addToCache = (key: string, data: ProductsResponse) => {
    setProductsCache((prev) => {
      const newCache = new Map(prev);

      // Limit cache size to 50 entries to prevent memory issues
      if (newCache.size >= 50) {
        // Remove the oldest entry (first in Map)
        const firstKey = newCache.keys().next().value;
        newCache.delete(firstKey);
      }

      newCache.set(key, data);
      return newCache;
    });
  };

  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart } =
    useCart();
  const { toasts, removeToast, showSuccess } = useToast();

  // Helper function to normalize category names for comparison
  const normalizeCategoryName = (categoryName: string): string => {
    return categoryName.toLowerCase().replace(/[^a-z0-9]/g, "-");
  };

  // Load categories on component mount (with caching)
  useEffect(() => {
    const loadCategories = async () => {
      // Check if categories are already cached
      if (categoriesCache) {
        console.log("Using cached categories:", categoriesCache);
        setCategories(categoriesCache);

        // Create a mapping of slugs to display names
        const namesMap: { [key: string]: string } = {};
        categoriesCache.forEach((slug) => {
          const displayName = slug
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
          namesMap[slug] = displayName;
        });
        setCategoryNames(namesMap);
        return;
      }

      try {
        console.log("Loading categories from API...");
        const categoriesData = await getCategories();
        console.log("Categories loaded:", categoriesData);

        // Cache the categories
        setCategoriesCache(categoriesData);
        setCategories(categoriesData);

        // Create a mapping of slugs to display names
        const namesMap: { [key: string]: string } = {};
        categoriesData.forEach((slug) => {
          const displayName = slug
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
          namesMap[slug] = displayName;
        });
        console.log("Category names map:", namesMap);
        setCategoryNames(namesMap);
      } catch (err) {
        console.error("Failed to load categories:", err);
        // Set empty array as fallback
        setCategories([]);
        setCategoryNames({});
      }
    };
    loadCategories();
  }, [categoriesCache]);

  // Load products when page, search, or category changes (with caching)
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        let response: ProductsResponse;
        let cacheKey: string;

        if (debouncedSearchQuery.trim()) {
          // For search queries, we don't cache as they're dynamic
          console.log("Loading search results from API...");
          response = await searchProducts(
            debouncedSearchQuery,
            itemsPerPage,
            currentPage * itemsPerPage
          );

          // If a category is selected, filter the search results by category
          if (selectedCategory) {
            console.log(
              "Filtering search results by category:",
              selectedCategory
            );
            const filteredProducts = response.products.filter((product) => {
              const normalizedProductCategory = normalizeCategoryName(
                product.category
              );
              return normalizedProductCategory === selectedCategory;
            });
            response = {
              ...response,
              products: filteredProducts,
              total: filteredProducts.length,
            };
          }
        } else if (selectedCategory) {
          // Create cache key for category products
          cacheKey = `category-${selectedCategory}-${itemsPerPage}-${
            currentPage * itemsPerPage
          }`;

          // Check if this category page is already cached
          if (productsCache.has(cacheKey)) {
            console.log("Using cached category products:", cacheKey);
            response = productsCache.get(cacheKey)!;
          } else {
            console.log("Loading category products from API:", cacheKey);
            response = await getProductsByCategory(
              selectedCategory,
              itemsPerPage,
              currentPage * itemsPerPage
            );
            // Cache the response
            addToCache(cacheKey, response);
          }
        } else {
          // Create cache key for all products
          cacheKey = `all-products-${itemsPerPage}-${
            currentPage * itemsPerPage
          }`;

          // Check if this page is already cached
          if (productsCache.has(cacheKey)) {
            console.log("Using cached all products:", cacheKey);
            response = productsCache.get(cacheKey)!;
          } else {
            console.log("Loading all products from API:", cacheKey);
            response = await getProducts(
              itemsPerPage,
              currentPage * itemsPerPage
            );
            // Cache the response
            addToCache(cacheKey, response);
          }
        }

        setProducts(response.products);
        setTotalProducts(response.total);
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError.message || "Failed to load products");
        setProducts([]);
        setTotalProducts(0);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [
    currentPage,
    debouncedSearchQuery,
    selectedCategory,
    itemsPerPage,
    productsCache,
  ]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(0); // Reset to first page when searching
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(0); // Reset to first page when changing category
    // Keep search term when changing category
  };

  const handleItemsPerPageChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const newItemsPerPage = parseInt(e.target.value, 10);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(0); // Reset to first page when changing items per page

    // Clear products cache when changing items per page
    // as the pagination structure changes
    setProductsCache(new Map());
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    const maxPage = Math.ceil(totalProducts / itemsPerPage) - 1;
    if (currentPage < maxPage) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    showSuccess(`${product.title} added to cart!`);
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      if (quantity === 0) {
        removeFromCart(productId);
        showSuccess(`${product.title} removed from cart!`);
      } else {
        updateQuantity(productId, quantity);
        showSuccess(`${product.title} quantity updated!`);
      }
    }
  };

  const getCartQuantity = (productId: number): number => {
    const cartItem = cart.items.find((item) => item.product.id === productId);
    return cartItem ? cartItem.quantity : 0;
  };

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  return (
    <div className="product-selection">
      <header className="selection-header">
        <h1>Revi Marketplace - Product Selection</h1>

        <div className="controls">
          <div className="search-container">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          <div className="filter-container">
            <Filter size={20} />
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="category-select"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {categoryNames[category] || category}
                </option>
              ))}
            </select>
          </div>

          <div className="pagination-size-container">
            <span className="pagination-size-label">Items per page:</span>
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              className="pagination-size-select"
            >
              {PAGINATION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="selection-main">
        {loading && <LoadingSpinner message="Loading products..." />}

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="empty-state">
            <p>No products found. Try adjusting your search or filter.</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartQuantity={getCartQuantity(product.id)}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                />
              ))}
            </div>

            <div className="pagination">
              <button
                onClick={handlePreviousPage}
                disabled={currentPage === 0}
                className="pagination-btn"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="page-info">
                Page {currentPage + 1} of {totalPages} ({totalProducts}{" "}
                products)
              </span>

              <button
                onClick={handleNextPage}
                disabled={currentPage >= totalPages - 1}
                className="pagination-btn"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}
      </main>

      <Cart
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        isOpen={cartOpen}
        onToggle={() => setCartOpen(!cartOpen)}
      />

      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
};
