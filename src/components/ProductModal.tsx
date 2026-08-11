'use client';

import React, { useState } from 'react';
import { Product } from '@/data/products';
import { X, Star, ShieldCheck, Leaf, ShoppingCart, Check, Info, Droplet } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'usage'>('overview');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card rounded-3xl border border-slate-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto">
          
          {/* Left Product Image */}
          <div className="md:col-span-5 relative bg-slate-900 min-h-[260px] md:min-h-full flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            
            {product.badge && (
              <span className="absolute top-4 left-4 bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
                {product.badge}
              </span>
            )}

            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md p-3 rounded-2xl border border-slate-800 text-xs">
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" /> Eco Impact
              </span>
              <p className="text-slate-300 text-[11px] mt-0.5">{product.ecoSavings}</p>
            </div>
          </div>

          {/* Right Product Details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div>
              {/* Category & Ratings */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] uppercase font-bold tracking-widest text-sky-400">
                  {product.category} wash
                </span>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                </div>
              </div>

              <h2 className="text-2xl font-extrabold text-white leading-tight mb-3">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-extrabold text-sky-300">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-500 line-through">${product.originalPrice}</span>
                )}
                <span className="text-xs text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-0.5 rounded-full font-semibold">
                  {product.loads} Loads Total (${(product.price / product.loads).toFixed(2)} / load)
                </span>
              </div>

              {/* Tabs navigation */}
              <div className="flex border-b border-slate-800 gap-6 text-xs font-bold text-slate-400 mb-4">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-2 border-b-2 transition-colors ${
                    activeTab === 'overview' ? 'border-sky-400 text-sky-400' : 'border-transparent hover:text-slate-200'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 border-b-2 transition-colors ${
                    activeTab === 'ingredients' ? 'border-sky-400 text-sky-400' : 'border-transparent hover:text-slate-200'
                  }`}
                >
                  Ingredients Transparency
                </button>
                <button
                  onClick={() => setActiveTab('usage')}
                  className={`pb-2 border-b-2 transition-colors ${
                    activeTab === 'usage' ? 'border-sky-400 text-sky-400' : 'border-transparent hover:text-slate-200'
                  }`}
                >
                  Dosage Guide
                </button>
              </div>

              {/* Tab Content */}
              <div className="text-xs leading-relaxed min-h-[120px]">
                {activeTab === 'overview' && (
                  <div className="space-y-3">
                    <p className="text-slate-300">{product.description}</p>
                    <div className="space-y-1.5 pt-1">
                      {product.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-slate-200">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'ingredients' && (
                  <div className="space-y-2">
                    <p className="text-slate-400 text-[11px]">100% Fully Disclosed Clean Ingredients:</p>
                    <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                      {product.ingredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'usage' && (
                  <div className="space-y-3">
                    <p className="text-slate-300">{product.usageGuide}</p>
                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-sky-300 flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>HE (High-Efficiency) and standard washing machine safe.</span>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-4">
              <button
                onClick={handleAdd}
                className={`w-full py-3.5 px-6 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                  added
                    ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/20'
                    : 'bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 shadow-sky-500/25 active:scale-95'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add {product.name} - ${product.price}</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
