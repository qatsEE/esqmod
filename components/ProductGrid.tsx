import React, { useState } from 'react';
import { Product } from '../types';
import { products } from '../data/products';
import { Filter, ShoppingBag } from 'lucide-react';

interface ProductGridProps {
  addToCart: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ addToCart }) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const categories = ['all', 'diver', 'chronograph', 'dress', 'field'];

  return (
    <div className="bg-luxury-900 min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-800 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-bold mb-2">Exclusive Collection</h2>
            <p className="text-gray-400">Hand-assembled masterpieces.</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-6 md:mt-0 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar">
            <Filter size={18} className="text-gold-500 mr-2 flex-shrink-0" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`uppercase text-xs tracking-widest px-4 py-2 rounded-full border transition-all whitespace-nowrap ${
                  filter === cat 
                    ? 'bg-gold-500 border-gold-500 text-luxury-900 font-bold' 
                    : 'border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative bg-luxury-800 rounded-sm overflow-hidden hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-white text-luxury-900 px-6 py-3 font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 hover:bg-gold-500"
                  >
                    <ShoppingBag size={18} /> Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl text-white font-serif">{product.name}</h3>
                  <span className="text-gold-500 font-bold font-mono">${product.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 border-t border-gray-700 pt-4">
                  <div>
                    <span className="block text-gray-300">Movement</span>
                    {product.specs.movement}
                  </div>
                  <div className="text-right">
                    <span className="block text-gray-300">Case</span>
                    {product.specs.caseSize}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;