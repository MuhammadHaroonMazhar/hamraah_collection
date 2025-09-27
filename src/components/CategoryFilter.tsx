import React from 'react';
import { categories } from '../data/products';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onCategoryChange }) => {
  const allCategories = [{ id: 'all', name: 'All Products', slug: 'all' }, ...categories];

  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {allCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`relative overflow-hidden rounded-lg aspect-square transition-all duration-300 ${
                selectedCategory === category.id 
                  ? 'ring-4 ring-pink-500 shadow-lg transform scale-105' 
                  : 'hover:shadow-md hover:scale-102'
              }`}
            >
              {category.id !== 'all' && (
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              )}
              <div className={`absolute inset-0 ${
                category.id === 'all' 
                  ? 'bg-gradient-to-br from-pink-500 to-purple-600' 
                  : 'bg-black bg-opacity-40'
              } flex items-center justify-center`}>
                <span className="text-white font-semibold text-sm md:text-base text-center px-2">
                  {category.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;