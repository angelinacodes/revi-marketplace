import React from "react";
import { Cart as CartType, CartItem } from "../types/product";
import { X, Plus, Minus, ShoppingCart } from "lucide-react";

interface CartProps {
  cart: CartType;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Cart: React.FC<CartProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  isOpen,
  onToggle,
}) => {
  return (
    <>
      {/* Cart Toggle Button */}
      <button className="cart-toggle" onClick={onToggle}>
        <ShoppingCart size={20} />
        <span className="cart-count">{cart.totalItems}</span>
      </button>

      {/* Cart Overlay */}
      {isOpen && (
        <div className="cart-overlay" onClick={onToggle}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Shopping Cart ({cart.totalItems} items)</h2>
              <button className="close-cart" onClick={onToggle}>
                <X size={20} />
              </button>
            </div>

            <div className="cart-content">
              {cart.items.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingCart size={48} />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.items.map((item: CartItem) => (
                      <div key={item.product.id} className="cart-item">
                        <img
                          src={item.product.thumbnail}
                          alt={item.product.title}
                        />
                        <div className="item-details">
                          <h4>{item.product.title}</h4>
                          <p>${item.product.price.toFixed(2)} each</p>
                        </div>
                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="item-total">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          className="remove-item"
                          onClick={() => onRemoveItem(item.product.id)}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-footer">
                    <div className="cart-total">
                      <strong>Total: ${cart.totalPrice.toFixed(2)}</strong>
                    </div>
                    <div className="cart-actions">
                      <button className="clear-cart" onClick={onClearCart}>
                        Clear Cart
                      </button>
                      <button className="checkout-btn">
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
