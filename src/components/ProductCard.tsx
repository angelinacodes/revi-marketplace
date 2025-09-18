import React from "react";
import { Product } from "../types/product";
import { ShoppingCart, Plus, Minus } from "lucide-react";

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  cartQuantity,
  onAddToCart,
  onUpdateQuantity,
}) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-price">
          <span className="price">${product.price.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <span className="discount">-{product.discountPercentage}%</span>
          )}
        </div>
        <div className="product-rating">
          <span>⭐ {product.rating.toFixed(1)}</span>
          <span className="stock">Stock: {product.stock}</span>
        </div>
        <div className="product-controls">
          {cartQuantity > 0 ? (
            <div className="quantity-controls">
              <button
                className="quantity-btn"
                onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
                disabled={product.stock === 0}
              >
                <Minus size={16} />
              </button>
              <span className="quantity-display">{cartQuantity}</span>
              <button
                className="quantity-btn"
                onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
                disabled={product.stock === 0 || cartQuantity >= product.stock}
              >
                <Plus size={16} />
              </button>
            </div>
          ) : (
            <button
              className="add-to-cart-btn"
              onClick={() => onAddToCart(product)}
              disabled={product.stock === 0}
            >
              <ShoppingCart size={16} />
              {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
