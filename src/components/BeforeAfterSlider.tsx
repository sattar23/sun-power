'use client';

import React, { useState, useRef } from 'react';
import { Sparkles, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950 border border-sky-800 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Proven Fabric Restoration
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            See the Bio-Enzyme <span className="text-gradient">Transformation</span>
          </h2>
          <p className="text-slate-400 text-base mt-4">
            Drag the interactive slider below to compare stained cotton fabric before treatment versus after a single 30°C cold wash with Sun Power Bio-Pods.
          </p>
        </div>

        {/* Interactive Draggable Split Container */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[400px] sm:h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-700 shadow-2xl cursor-ew-resize select-none"
          >
            {/* After Image (Right side underneath) */}
            <div className="absolute inset-0 bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1520591799316-6b301db454bc?auto=format&fit=crop&w=1200&q=80"
                alt="After Sun Power Wash Clean Fabric"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/40 via-transparent to-transparent" />
              <div className="absolute top-6 right-6 bg-emerald-500/90 backdrop-blur-md text-slate-950 font-black text-xs px-4 py-2 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-slate-950" />
                <span>After Sun Power Wash (Pristine Clean)</span>
              </div>
            </div>

            {/* Before Image (Left side clipped) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden bg-slate-950 border-r-2 border-sky-400 shadow-2xl"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=80"
                alt="Before Wash Stained Fabric"
                className="w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current ? containerRef.current.clientWidth : '100%' }}
              />
              <div className="absolute inset-0 bg-amber-950/20" />
              <div className="absolute top-6 left-6 bg-red-500/90 backdrop-blur-md text-white font-black text-xs px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                Before Wash (Wine & Oil Stain)
              </div>
            </div>

            {/* Draggable Divider Handle */}
            <div
              className="absolute inset-y-0 flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-10 h-10 -ml-5 rounded-full bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 flex items-center justify-center shadow-2xl border-2 border-white ring-4 ring-sky-500/30">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
            </div>

          </div>

          <p className="text-center text-xs text-slate-500 mt-4">
            👈 Drag handle left & right to inspect micro-fiber cleanliness 👉
          </p>
        </div>

      </div>
    </section>
  );
};
