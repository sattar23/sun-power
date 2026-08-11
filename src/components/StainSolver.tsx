'use client';

import React, { useState } from 'react';
import { STAINS, FABRICS, getStainSolution } from '@/data/stainData';
import { PRODUCTS, Product } from '@/data/products';
import { Sparkles, CheckCircle2, AlertCircle, Thermometer, ArrowRight, ShoppingCart } from 'lucide-react';

interface StainSolverProps {
  onAddToCart: (product: Product) => void;
}

export const StainSolver: React.FC<StainSolverProps> = ({ onAddToCart }) => {
  const [selectedStain, setSelectedStain] = useState<string>('wine');
  const [selectedFabric, setSelectedFabric] = useState<string>('cotton');

  const solution = getStainSolution(selectedStain, selectedFabric);
  const matchedProduct = PRODUCTS.find(p => p.id === solution.productId) || PRODUCTS[0];

  return (
    <section id="stain-solver" className="py-20 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950 border border-sky-800 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Laundry Intelligence
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The Interactive <span className="text-gradient">Stain Solver</span>
          </h2>
          <p className="text-slate-400 text-base mt-4 leading-relaxed">
            Select your stain type and fabric material below to generate a tailored bio-enzyme treatment routine verified by textile care experts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Selection Column */}
          <div className="lg:col-span-6 space-y-8 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800">
            
            {/* Step 1: Select Stain */}
            <div>
              <label className="block text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center justify-between">
                <span>Step 1: Select Stain Type</span>
                <span className="text-xs text-sky-400 font-normal">Pick 1 of 6</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {STAINS.map((stain) => {
                  const active = selectedStain === stain.id;
                  return (
                    <button
                      key={stain.id}
                      onClick={() => setSelectedStain(stain.id)}
                      className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-sky-900/80 to-teal-900/80 border-sky-400 text-white shadow-lg shadow-sky-500/20 ring-1 ring-sky-400'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <span className="text-2xl">{stain.icon}</span>
                      <span className="text-xs font-semibold leading-snug">{stain.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Fabric */}
            <div>
              <label className="block text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center justify-between">
                <span>Step 2: Select Garment Fabric</span>
                <span className="text-xs text-sky-400 font-normal">Pick 1 of 4</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {FABRICS.map((fabric) => {
                  const active = selectedFabric === fabric.id;
                  return (
                    <button
                      key={fabric.id}
                      onClick={() => setSelectedFabric(fabric.id)}
                      className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-teal-900/80 to-emerald-900/80 border-emerald-400 text-white shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400'
                          : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <span className="text-2xl">{fabric.icon}</span>
                      <span className="text-xs font-semibold leading-snug">{fabric.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary Badge */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Targeting stain:</span>
              <span className="font-bold text-sky-300 flex items-center gap-2">
                {STAINS.find(s => s.id === selectedStain)?.name} on {FABRICS.find(f => f.id === selectedFabric)?.name}
              </span>
            </div>

          </div>

          {/* Right Solution Card */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 border border-sky-500/30 space-y-6">
            
            {/* Card Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60 inline-block mb-2">
                  Tailored Wash Recipe
                </span>
                <h3 className="text-2xl font-extrabold text-white">
                  {solution.stainName} on {solution.fabricName}
                </h3>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Difficulty</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-block mt-0.5 ${
                  solution.difficulty === 'Easy' 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {solution.difficulty}
                </span>
              </div>
            </div>

            {/* Water Temp Guide */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-sky-950/40 border border-sky-800/50 text-xs">
              <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400">
                <Thermometer className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block">Recommended Water Temp</span>
                <span className="text-sky-300">{solution.waterTemp}</span>
              </div>
            </div>

            {/* Steps List */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">Step-by-Step Restoration Protocol</h4>
              {solution.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs text-slate-200">
                  <span className="w-5 h-5 rounded-full bg-sky-900 text-sky-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            {/* Pro Tip Box */}
            <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/40 text-xs text-amber-200/90 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300 block font-bold mb-0.5">Expert Laundering Tip:</strong>
                <span>{solution.proTip}</span>
              </div>
            </div>

            {/* Recommended Product Box */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={matchedProduct.image}
                  alt={matchedProduct.name}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Recommended Formula</span>
                  <h5 className="text-sm font-bold text-white line-clamp-1">{matchedProduct.name}</h5>
                  <span className="text-xs font-semibold text-sky-400">${matchedProduct.price}</span>
                </div>
              </div>

              <button
                onClick={() => onAddToCart(matchedProduct)}
                className="flex items-center gap-2 bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-sky-500/20 transition-all shrink-0 active:scale-95"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add Formula</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
