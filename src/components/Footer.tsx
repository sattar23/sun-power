'use client';

import React, { useState } from 'react';
import { Droplets, Sparkles, Send, ShieldCheck, Heart, Leaf, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-xs">
      
      {/* Eco Certifications Bar */}
      <div className="border-b border-slate-900 bg-slate-900/40 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex items-center justify-center gap-2 text-slate-300 font-semibold">
            <span className="text-emerald-400 text-base">🌱</span>
            <span>Certified B Corporation</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300 font-semibold">
            <span className="text-sky-400 text-base">🐰</span>
            <span>Leaping Bunny Cruelty-Free</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300 font-semibold">
            <span className="text-teal-400 text-base">🌊</span>
            <span>Plastic Bank Ocean Partner</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-slate-300 font-semibold">
            <span className="text-amber-400 text-base">⚡</span>
            <span>100% Renewable Energy Lab</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 via-teal-400 to-emerald-400 p-0.5 shadow-lg shadow-sky-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-sky-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
                SUN <span className="text-gradient-gold">POWER</span>
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Next-generation solar bio-enzyme laundry & dish detergent. Formulated without phosphates, chlorine, optical brighteners, or single-use plastic jugs.
            </p>

            <p className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} Sun Power Detergent Co. All rights reserved. Made for a cleaner planet.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Eco Detergents</h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#products" className="hover:text-sky-400 transition-colors">Bio-Pods Ultra</a></li>
              <li><a href="#products" className="hover:text-sky-400 transition-colors">Ocean Breeze Liquid</a></li>
              <li><a href="#products" className="hover:text-sky-400 transition-colors">Sensitive Unscented</a></li>
              <li><a href="#products" className="hover:text-sky-400 transition-colors">Silk & Cashmere Care</a></li>
              <li><a href="#products" className="hover:text-sky-400 transition-colors">StainBlast Spray</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Interactive Tools</h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#stain-solver" className="hover:text-sky-400 transition-colors">Stain Solver Tool</a></li>
              <li><a href="#calculator" className="hover:text-sky-400 transition-colors">Plastic Savings Calc</a></li>
              <li><a href="#science" className="hover:text-sky-400 transition-colors">6-Enzyme Science</a></li>
              <li><a href="#reviews" className="hover:text-sky-400 transition-colors">Customer Reviews</a></li>
              <li><a href="#contact" className="hover:text-sky-400 transition-colors">Wholesale & Samples</a></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Join the Zero-Plastic Movement</h4>
            <p className="text-slate-400">
              Subscribe for exclusive eco-tips, laundry stain guides, and 15% off refills.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/80 border border-emerald-800 text-emerald-300 rounded-xl flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Subscribed! Check your inbox for welcome gift.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-400 hover:to-teal-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </footer>
  );
};
