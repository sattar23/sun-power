'use client';

import React, { useState } from 'react';
import { PRODUCTS, Product } from '@/data/products';
import { Star, ShoppingCart, Eye, Sparkles, Filter, Leaf, Check } from 'lucide-react';

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart, onQuickView }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'pods', label: 'Eco Bio Pods' },
    { id: 'liquid', label: 'Liquid Concentrates' },
    { id: 'stain', label: 'Stain Eraser' },
    { id: 'delicate', label: 'Silk & Delicate' },
    { id: 'dish', label: 'Dish Wash' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    onAddToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <section id="products" className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Leaf className="w-3.5 h-3.5" /> 100% Non-Toxic & Plant-Derived
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Our Eco-Clean <span className="text-gradient">Collection</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
              Engineered with bio-enzymes to tackle tough laundry without toxic fillers or single-use plastics.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 shadow-md shadow-sky-500/20'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group border border-slate-800 hover:border-sky-500/40 transition-all duration-300"
              >
                
                {/* Image & Badges */}
                <div className="relative h-60 bg-slate-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Badge */}
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                      {product.badge}
                    </span>
                  )}

                  {/* Quick View Button Overlay */}
                  <button
                    onClick={() => onQuickView(product)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 backdrop-blur-md text-slate-300 hover:text-white hover:bg-slate-900 border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    title="Quick View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  {/* Eco Impact Tag */}
                  <div className="absolute bottom-3 left-3 right-3 text-[11px] text-emerald-300 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="font-medium truncate">{product.ecoSavings}</span>
                    <span className="font-mono font-bold text-sky-300">{product.loads} Lds</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  
                  <div>
                    {/* Ratings */}
                    <div className="flex items-center gap-1.5 mb-1.5 text-xs text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold text-white">{product.rating}</span>
                      <span className="text-slate-500 text-[11px]">({product.reviewsCount})</span>
                    </div>

                    {/* Title */}
                    <h3
                      onClick={() => onQuickView(product)}
                      className="font-extrabold text-base text-white group-hover:text-sky-300 transition-colors line-clamp-1 cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-slate-500 block">Price</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-extrabold text-white">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-500 line-through">${product.originalPrice}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`flex items-center gap-1.5 text-xs font-bold py-2.5 px-3.5 rounded-xl transition-all duration-200 shadow-md ${
                        isAdded
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 shadow-sky-500/20 active:scale-95'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
