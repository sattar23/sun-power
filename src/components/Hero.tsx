'use client';

import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Leaf, Star, CheckCircle, Zap, Sun } from 'lucide-react';

interface HeroProps {
  onExploreProducts: () => void;
  onOpenStainTool: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts, onOpenStainTool }) => {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-slate-950 pt-10 pb-20">
      {/* Background Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/20 via-teal-500/15 to-sky-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">

            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-light border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>Sun Power Bio-Enzyme Cold-Water Tech</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Zero Plastic. <br className="hidden sm:inline" />
              <span className="text-gradient-gold">Harness Sun Power.</span> <br />
              100% Stain Erasure.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Stop washing clothes with petroleum toxins and plastic jugs. Sun Power uses 6 targeted solar bio-enzymes to dissolve stubborn wine, grease & coffee stains in cool 30°C water — keeping your wardrobe vibrant for life.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 via-teal-500 to-sky-500 hover:from-amber-400 hover:to-sky-400 text-slate-950 font-extrabold text-base py-4 px-8 rounded-2xl shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Shop Sun Power Detergents</span>
                <ArrowRight className="w-5 h-5 text-slate-950" />
              </button>

              <button
                onClick={onOpenStainTool}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 glass-panel hover:bg-slate-800/80 text-amber-300 hover:text-white border border-amber-500/40 font-bold text-base py-4 px-7 rounded-2xl transition-all duration-300"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Instant Stain Solver Tool</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <div className="flex items-center justify-center lg:justify-start text-amber-400 gap-1 text-sm font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>4.9 / 5.0</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">14,200+ Verified Reviews</p>
              </div>

              <div>
                <div className="text-emerald-400 font-bold text-sm flex items-center justify-center lg:justify-start gap-1">
                  <Leaf className="w-4 h-4" />
                  <span>1.4M Plastic Saved</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Compostable Packaging</p>
              </div>

              <div>
                <div className="text-sky-400 font-bold text-sm flex items-center justify-center lg:justify-start gap-1">
                  <Zap className="w-4 h-4" />
                  <span>70% Cold Savings</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Effective in 20°C Water</p>
              </div>
            </div>

          </div>

          {/* Right Hero Product Card Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            <div className="relative w-full max-w-md glass-card rounded-3xl p-6 shadow-2xl border border-amber-500/30 overflow-hidden group">
              <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-teal-500 text-slate-950 font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                Solar Bio-Tech
              </div>

              {/* Product Hero Image */}
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6 bg-slate-900 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80"
                  alt="Sun Power Bio-Pods Ultra Clean"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200 bg-slate-950/80 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" /> 60 Solar Bio Pods
                  </span>
                  <span className="text-amber-300 font-semibold">$24.99 / box</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-white">Sun Power Bio-Pods™ Ultra</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Dissolves completely in cold water. Contains targeted solar enzymes for wine, coffee, lipids, and sweat proteins.
                </p>

                <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-400">
                  <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md">Zero Plastic</span>
                  <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md">Hypoallergenic</span>
                  <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md">100% Vegan</span>
                </div>
              </div>
            </div>

            {/* Floating Glass Accent Pill 1 */}
            <div className="absolute -bottom-6 -left-4 glass-panel p-3.5 rounded-2xl border border-amber-500/40 shadow-xl flex items-center gap-3 animate-float hidden sm:flex">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                ☀️
              </div>
              <div>
                <p className="text-xs font-bold text-white">Sun Power Formula</p>
                <p className="text-[10px] text-slate-400">Solar Fermented Enzymes</p>
              </div>
            </div>

            {/* Floating Glass Accent Pill 2 */}
            <div className="absolute -top-4 -right-4 glass-panel p-3.5 rounded-2xl border border-emerald-500/40 shadow-xl flex items-center gap-3 animate-float hidden sm:flex" style={{ animationDelay: '2s' }}>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                🌱
              </div>
              <div>
                <p className="text-xs font-bold text-white">Cold Water Active</p>
                <p className="text-[10px] text-slate-400">Saves 70% Wash Energy</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
