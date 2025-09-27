import React from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300">
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 space-y-2">
          {product.isNew && (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              NEW
            </span>
          )}
          {product.isOnSale && product.discount && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <button
            onClick={() => onProductClick(product)}
            className="bg-white p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
          >
            <Eye className="h-5 w-5 text-gray-700" />
          </button>
          <button className="bg-white p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
            <Heart className="h-5 w-5 text-gray-700" />
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-pink-600 p-2 rounded-full hover:bg-pink-700 transition-colors duration-200"
          >
            <ShoppingCart className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-pink-600">
              PKR {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                PKR {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-1">
            {product.colors.slice(0, 3).map((color, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{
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
                }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-sm text-gray-600">
            Sizes: {product.sizes.join(', ')}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            product.inStock 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;