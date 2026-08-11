'use client';

import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Leaf, Dna, Droplets, Box, RefreshCw } from 'lucide-react';

export const ScienceSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'enzymes' | 'cold' | 'packaging'>('enzymes');

  return (
    <section id="science" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950 border border-sky-800 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Dna className="w-3.5 h-3.5" /> Bio-Engineering Integrity
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            The Science of <span className="text-gradient">Clean Molecules</span>
          </h2>
          <p className="text-slate-400 text-base mt-4">
            Legacy detergents rely on petroleum surfactants and artificial optical brighteners that coat clothing. Sun Power uses active bio-catalysts derived from plant & solar fermented enzymes.
          </p>
        </div>

        {/* Tab Headers */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-1.5 rounded-2xl border border-slate-800 flex gap-2 max-w-xl w-full">
            <button
              onClick={() => setActiveTab('enzymes')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'enzymes'
                  ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 shadow-lg shadow-sky-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Dna className="w-4 h-4" />
              <span>6-Enzyme Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('cold')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'cold'
                  ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 shadow-lg shadow-sky-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Droplets className="w-4 h-4" />
              <span>Cold-Water Action</span>
            </button>

            <button
              onClick={() => setActiveTab('packaging')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                activeTab === 'packaging'
                  ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 shadow-lg shadow-sky-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Box className="w-4 h-4" />
              <span>Zero-Plastic Pod</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-slate-800 max-w-5xl mx-auto">
          {activeTab === 'enzymes' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <span className="text-xs font-extrabold text-sky-400 uppercase tracking-wider block">Protease & Amylase</span>
                <h4 className="text-lg font-bold text-white">Blood, Milk & Sauce Eraser</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Digests protein peptide bonds and complex carbohydrate chains into water-soluble sugars.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider block">Lipase & Pectate</span>
                <h4 className="text-lg font-bold text-white">Grease & Fruit Dissolver</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Target hydrophobic lipid oils, lard, cosmetics, wine tannins, and citrus juices.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <span className="text-xs font-extrabold text-teal-400 uppercase tracking-wider block">Cellulase Fabric Guard</span>
                <h4 className="text-lg font-bold text-white">Anti-Pilling Shield</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Trims micro-damaged cotton fuzz fibers to prevent pilling and lock in original garment colors.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'cold' && (
            <div className="space-y-6 text-center max-w-3xl mx-auto">
              <span className="text-xs font-extrabold text-sky-400 uppercase tracking-widest bg-sky-950 px-3 py-1 rounded-full border border-sky-800 inline-block">
                Hydro-Kinetic Activation
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Dissolves 100% in 15 seconds at 20°C (68°F)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Standard powder and liquid detergents clump or fail to dissolve in cold cycles, leaving chalky white streaks on dark clothes. Sun Power's plant surfactant matrix activates instantaneously in cold tap water, saving 70% of wash electricity.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 text-left">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-emerald-400 font-mono">15 sec</span>
                  <p className="text-xs text-slate-400 mt-0.5">Dissolve Time</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-sky-400 font-mono">0% Residue</span>
                  <p className="text-xs text-slate-400 mt-0.5">No White Streaks</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-amber-400 font-mono">-70% kWh</span>
                  <p className="text-xs text-slate-400 mt-0.5">Power Usage</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'packaging' && (
            <div className="space-y-6 text-center max-w-3xl mx-auto">
              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800 inline-block">
                PVA Water-Soluble Casing
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Completely Biodegradable into H₂O & Carbon
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Our pod casings are made from Polyvinyl Alcohol (PVA), a non-toxic water-soluble film consumed by natural wastewater micro-organisms. Packaged in 100% recycled paperboard printed with organic soy ink.
              </p>

              <div className="flex items-center justify-center gap-6 pt-4 text-xs font-bold text-emerald-300">
                <span className="flex items-center gap-1.5 bg-emerald-950/80 px-3.5 py-2 rounded-xl border border-emerald-800">
                  <Leaf className="w-4 h-4" /> 100% Plastic Free
                </span>
                <span className="flex items-center gap-1.5 bg-emerald-950/80 px-3.5 py-2 rounded-xl border border-emerald-800">
                  <RefreshCw className="w-4 h-4" /> FSC Certified Paper Box
                </span>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
