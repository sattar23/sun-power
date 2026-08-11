'use client';

import React, { useState } from 'react';
import { Leaf, Zap, DollarSign, Droplet, Sparkles, Award } from 'lucide-react';

export const DosageCalculator: React.FC = () => {
  const [weeklyLoads, setWeeklyLoads] = useState<number>(6);
  const [washTemp, setWashTemp] = useState<number>(30); // 20, 30, 40, 60

  // Calculations
  const annualLoads = weeklyLoads * 52;
  const plasticBottlesSaved = Math.round(annualLoads * 0.45); // 0.45 bottles per load compared to bulky liquids
  const co2SavedKg = Math.round(annualLoads * 0.85 + (60 - washTemp) * 1.2);
  const energyCostSaved = Math.round(annualLoads * 0.28 * (washTemp < 40 ? 1.5 : 0.8));
  const waterGallonsSaved = Math.round(annualLoads * 4.2);

  return (
    <section id="calculator" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      {/* Orbs */}
      <div className="absolute top-1/2 left-1/4 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Leaf className="w-3.5 h-3.5" /> Interactive Sustainability Impact
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Calculate Your <span className="text-gradient">Annual Eco Savings</span>
          </h2>
          <p className="text-slate-400 text-base mt-4">
            Adjust your household laundry habits below to see how switching to Sun Power reduces plastic waste, energy bills, and carbon footprint.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Sliders */}
          <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-8">
            
            {/* Slider 1: Loads per week */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-sky-400" />
                  <span>Household Loads per Week</span>
                </label>
                <span className="text-xl font-extrabold text-sky-300 font-mono bg-sky-950 px-3 py-1 rounded-xl border border-sky-800">
                  {weeklyLoads} loads/wk
                </span>
              </div>
              
              <input
                type="range"
                min="1"
                max="20"
                value={weeklyLoads}
                onChange={(e) => setWeeklyLoads(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>1 (Single)</span>
                <span>10 (Family)</span>
                <span>20 (Commercial)</span>
              </div>
            </div>

            {/* Slider 2: Wash Temperature */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span>Target Wash Temperature</span>
                </label>
                <span className="text-xl font-extrabold text-emerald-300 font-mono bg-emerald-950 px-3 py-1 rounded-xl border border-emerald-800">
                  {washTemp}°C ({washTemp === 20 || washTemp === 30 ? 'Eco Cold' : 'Warm'})
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 mb-2">
                {[20, 30, 40, 60].map((temp) => (
                  <button
                    key={temp}
                    onClick={() => setWashTemp(temp)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                      washTemp === temp
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold shadow-md'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {temp}°C
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 italic">
                *Sun Power Bio-Pods are engineered to achieve 100% active stain breakdown at 20°C!
              </p>
            </div>

            {/* Quick Fact Banner */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 text-xs text-slate-300">
              <Award className="w-5 h-5 text-yellow-400 shrink-0" />
              <span>
                Washing at 30°C vs 60°C reduces electric grid energy consumption by over 60% per load!
              </span>
            </div>

          </div>

          {/* Results Grid Display */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Metric 1: Plastic Bottles */}
            <div className="glass-card p-6 rounded-3xl border border-emerald-500/30 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
                  <Leaf className="w-6 h-6" />
                </span>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800">
                  Annual Impact
                </span>
              </div>
              <div>
                <span className="text-4xl font-black text-white font-mono">{plasticBottlesSaved}</span>
                <span className="text-xl font-bold text-emerald-400 ml-1">bottles</span>
                <h4 className="text-sm font-bold text-slate-200 mt-1">Plastic Jugs Eliminated</h4>
                <p className="text-xs text-slate-400 mt-1">Zero heavy plastic bottles shipped or dumped in landfills.</p>
              </div>
            </div>

            {/* Metric 2: CO2 Reduction */}
            <div className="glass-card p-6 rounded-3xl border border-sky-500/30 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="p-3 rounded-2xl bg-sky-500/20 text-sky-400">
                  <Zap className="w-6 h-6" />
                </span>
                <span className="text-xs font-semibold text-sky-400 bg-sky-950 px-2.5 py-1 rounded-full border border-sky-800">
                  Clean Air
                </span>
              </div>
              <div>
                <span className="text-4xl font-black text-white font-mono">{co2SavedKg}</span>
                <span className="text-xl font-bold text-sky-400 ml-1">kg</span>
                <h4 className="text-sm font-bold text-slate-200 mt-1">CO₂ Offset Annually</h4>
                <p className="text-xs text-slate-400 mt-1">Equivalent to planting {Math.round(co2SavedKg / 20)} mature evergreen trees.</p>
              </div>
            </div>

            {/* Metric 3: Money Saved */}
            <div className="glass-card p-6 rounded-3xl border border-amber-500/30 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="p-3 rounded-2xl bg-amber-500/20 text-amber-400">
                  <DollarSign className="w-6 h-6" />
                </span>
                <span className="text-xs font-semibold text-amber-400 bg-amber-950 px-2.5 py-1 rounded-full border border-amber-800">
                  Energy Bill
                </span>
              </div>
              <div>
                <span className="text-4xl font-black text-white font-mono">${energyCostSaved}</span>
                <h4 className="text-sm font-bold text-slate-200 mt-1">Utility Bill Savings</h4>
                <p className="text-xs text-slate-400 mt-1">Saved by heating 70% less water for laundry cycles.</p>
              </div>
            </div>

            {/* Metric 4: Water Gallons */}
            <div className="glass-card p-6 rounded-3xl border border-teal-500/30 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <span className="p-3 rounded-2xl bg-teal-500/20 text-teal-400">
                  <Droplet className="w-6 h-6" />
                </span>
                <span className="text-xs font-semibold text-teal-400 bg-teal-950 px-2.5 py-1 rounded-full border border-teal-800">
                  Conservation
                </span>
              </div>
              <div>
                <span className="text-4xl font-black text-white font-mono">{waterGallonsSaved}</span>
                <span className="text-xl font-bold text-teal-400 ml-1">gal</span>
                <h4 className="text-sm font-bold text-slate-200 mt-1">Water Weight Saved</h4>
                <p className="text-xs text-slate-400 mt-1">Concentrated formula ships zero excess water filler.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
