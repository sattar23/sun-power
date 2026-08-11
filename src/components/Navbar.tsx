'use client';

import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Sun, Menu, X, Search, Leaf } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      {/* Top Eco Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-teal-600 to-sky-600 text-white text-xs py-2 px-4 font-medium text-center flex items-center justify-center gap-3 shadow-sm">
        <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase">
          <Leaf className="w-3 h-3 text-amber-200" /> 100% Solar Bio-Power
        </span>
        <span className="hidden sm:inline">Use code <strong className="bg-white/20 px-1.5 py-0.5 rounded text-yellow-200 font-mono font-bold">PURE20</strong> for 20% OFF your first Sun Power order!</span>
        <span className="sm:hidden">Get 20% Off Code: <strong>PURE20</strong></span>
      </div>

      {/* Main Glass Navbar */}
      <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-sky-400 to-emerald-400 p-0.5 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Sun className="w-6 h-6 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
                  SUN <span className="text-gradient-gold">POWER</span>
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                </span>
                <span className="text-[10px] text-slate-400 tracking-widest uppercase font-semibold">Bio-Detergent Co.</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
              <a href="#products" className="hover:text-amber-400 transition-colors py-2 flex items-center gap-1">
                Products
              </a>
              <a href="#stain-solver" className="hover:text-amber-400 transition-colors py-2 flex items-center gap-1.5 text-amber-400 bg-amber-950/40 border border-amber-800/50 px-3 py-1 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Stain Solver Tool
              </a>
              <a href="#calculator" className="hover:text-amber-400 transition-colors py-2">
                Eco Calculator
              </a>
              <a href="#science" className="hover:text-amber-400 transition-colors py-2">
                Bio-Science
              </a>
              <a href="#reviews" className="hover:text-amber-400 transition-colors py-2">
                Reviews
              </a>
              <a href="#contact" className="hover:text-amber-400 transition-colors py-2">
                Wholesale
              </a>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              
              {/* Search Bar Input */}
              <div className="hidden lg:flex items-center relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search Sun Power pods..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-900/90 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 rounded-full pl-9 pr-4 py-2 w-44 focus:outline-none focus:border-amber-500 focus:w-56 transition-all duration-300"
                />
              </div>

              {/* Cart Drawer Button */}
              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-2 bg-gradient-to-r from-amber-500 to-teal-500 hover:from-amber-400 hover:to-teal-400 text-slate-950 text-xs font-extrabold py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all duration-200 transform active:scale-95"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4 text-slate-950" />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="bg-slate-950 text-amber-300 font-extrabold text-[11px] w-5 h-5 rounded-full flex items-center justify-center border border-amber-400 animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-200 hover:text-amber-400 font-medium"
            >
              Shop Sun Power Detergents
            </a>
            <a
              href="#stain-solver"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-amber-400 font-semibold flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Stain Solver Tool
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-200 hover:text-amber-400"
            >
              Eco Savings Calculator
            </a>
            <a
              href="#science"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-200 hover:text-amber-400"
            >
              Bio-Enzyme Science
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-200 hover:text-amber-400"
            >
              Customer Reviews
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-200 hover:text-amber-400"
            >
              Wholesale & Samples
            </a>
          </div>
        )}
      </header>
    </>
  );
};
