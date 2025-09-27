import React, { useState } from 'react';
import { X, ShoppingCart, Heart, Share2, Plus, Minus, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, selectedSize: string, selectedColor: string, quantity: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onClose();
  };

  const getColorStyle = (color: string) => ({
    backgroundColor: color.toLowerCase() === 'white' ? '#ffffff' :
      color.toLowerCase() === 'black' ? '#000000' :
      color.toLowerCase() === 'pink' ? '#ec4899' :
      color.toLowerCase() === 'blue' ? '#3b82f6' :
      color.toLowerCase() === 'green' ? '#10b981' :
      color.toLowerCase() === 'red' ? '#ef4444' :
      color.toLowerCase() === 'yellow' ? '#f59e0b' :
      color.toLowerCase() === 'purple' ? '#8b5cf6' :
      color.toLowerCase() === 'navy' ? '#1e3a8a' :
      color.toLowerCase() === 'maroon' ? '#7c2d12' :
      color.toLowerCase() === 'gold' ? '#d97706' :
      color.toLowerCase() === 'brown' ? '#92400e' :
      color.toLowerCase() === 'mustard' ? '#ca8a04' :
      color.toLowerCase() === 'olive' ? '#65a30d' :
      color.toLowerCase() === 'cream' ? '#fef3c7' :
      color.toLowerCase() === 'beige' ? '#d6d3d1' :
      color.toLowerCase() === 'burgundy' ? '#7c2d12' :
      color.toLowerCase() === 'pearl' ? '#f3f4f6' :
      color.toLowerCase() === 'champagne' ? '#fef3c7' :
      color.toLowerCase() === 'rose gold' ? '#f97316' :
      '#9ca3af'
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Product Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-lg">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {product.images.length > 1 && (
                <div className="flex space-x-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors duration-200 ${
                        selectedImage === index ? 'border-pink-500' : 'border-gray-200'
                      }`}
                    >
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">(4.8) • 127 reviews</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-3xl font-bold text-pink-600">
                    PKR {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        PKR {product.originalPrice.toLocaleString()}
                      </span>
                      <span className="bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded-full">
                        Save {product.discount}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">{product.description}</p>

              {/* Size Selection */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors duration-200 ${
                        selectedSize === size
                          ? 'bg-pink-600 text-white border-pink-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-pink-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Color: {selectedColor}</h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                        selectedColor === color ? 'border-pink-500 shadow-md scale-110' : 'border-gray-300'
                      }`}
                      style={getColorStyle(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 text-gray-900 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">
                    Stock: In Stock ({product.inStock ? '15+' : '0'} available)
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-pink-600 text-white py-3 px-6 rounded-md font-medium hover:bg-pink-700 transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
                
                <button className="px-4 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
                  <Heart className="h-5 w-5" />
                </button>
                
                <button className="px-4 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t pt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-900">Category:</span>
                    <span className="text-gray-600 ml-2">{product.subcategory}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Fabric:</span>
                    <span className="text-gray-600 ml-2">Premium Quality</span>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600">
                  <p>• Free shipping on orders over PKR 5,000</p>
                  <p>• 7-day exchange policy</p>
                  <p>• Authentic HamRaah product</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;