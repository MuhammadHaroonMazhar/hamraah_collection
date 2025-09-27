import React from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, selectedSize: string, selectedColor: string, quantity: number) => void;
  onRemoveItem: (productId: string, selectedSize: string, selectedColor: string) => void;
  cartTotal: number;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, cartTotal }) => {
  if (!isOpen) return null;

  const handleCheckout = () => {
    // This would typically integrate with a payment processor
    alert('Redirecting to secure checkout...');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Shopping Cart ({cart.length})</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <ShoppingBag className="h-16 w-16 mb-4" />
                <p className="text-lg font-medium">Your cart is empty</p>
                <p className="text-sm">Add some beautiful items to get started</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex space-x-4">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-20 w-20 flex-shrink-0 rounded-md object-cover"
                    />
                    <div className="flex-1 space-y-2">
                      <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <span>Size: {item.selectedSize}</span>
                        <span>•</span>
                        <span>Color: {item.selectedColor}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 rounded transition-colors duration-200"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 rounded transition-colors duration-200"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-pink-600">
                            PKR {(item.price * item.quantity).toLocaleString()}
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.id, item.selectedSize, item.selectedColor)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors duration-200"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-gray-200 px-6 py-4 space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-pink-600">PKR {cartTotal.toLocaleString()}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-pink-600 text-white py-3 px-4 rounded-md font-medium hover:bg-pink-700 transition-colors duration-200"
              >
                Proceed to Checkout
              </button>
              <p className="text-xs text-gray-500 text-center">
                Secure checkout • Free shipping on orders over PKR 5,000
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;