'use client';

import React, { useState } from 'react';
import { Star, CheckCircle, ThumbsUp, MessageSquare, ShieldCheck } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  productUsed: string;
  verified: boolean;
}

const REVIEWS_DATA: Review[] = [
  {
    id: 'r1',
    author: 'Sarah Jenkins',
    rating: 5,
    date: '2 days ago',
    title: 'Erased Red Wine from White Linen Sofa Covers!',
    comment: 'I spilled almost a full glass of Pinot Noir on our white linen sofa slipcover. Used StainBlast Spray and 1 Sun Power Bio-Pod in cold water — the wine vanished completely with ZERO discoloration!',
    productUsed: 'Sun Power Bio-Pods™ Ultra Clean',
    verified: true
  },
  {
    id: 'r2',
    author: 'Dr. Marcus Vance',
    rating: 5,
    date: '1 week ago',
    title: 'Finally, a Detergent my Eczema-Prone Baby can Tolerate',
    comment: 'As a dermatologist and father, I scrutinize ingredients. Sun Power Sensitive Unscented is truly free of hidden optical brighteners and harsh fragrance chemicals. No skin flareups!',
    productUsed: 'Sun Power Sensitive Pure™ Unscented',
    verified: true
  },
  {
    id: 'r3',
    author: 'Elena Rostova',
    rating: 5,
    date: '2 weeks ago',
    title: 'Saved $180 on my Winter Utility Bill',
    comment: 'Switching all laundry cycles to 20°C cold water with these pods actually cut down our electric bill noticeably. Plus no more heavy plastic jugs taking up laundry room space.',
    productUsed: 'Sun Power™ Ocean Breeze Liquid',
    verified: true
  },
  {
    id: 'r4',
    author: 'David Thorne',
    rating: 5,
    date: '3 weeks ago',
    title: 'Gym Apparel Sweat Odor is GONE',
    comment: 'Synthetic workout shirts usually hold onto funky BO smells even after washing. The Pro-Clean formula eliminated old gym odor completely in a single wash.',
    productUsed: 'Sun Power Pro-Clean™ Athletic',
    verified: true
  }
];

export const ReviewsSection: React.FC = () => {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  const filteredReviews = filterRating === 'all'
    ? REVIEWS_DATA
    : REVIEWS_DATA.filter(r => r.rating === filterRating);

  return (
    <section id="reviews" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950 border border-amber-800 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> 14,200+ Verified Buyers
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Loved by <span className="text-gradient-gold">Eco-Conscious Homes</span>
          </h2>
          <p className="text-slate-400 text-base mt-4">
            Real feedback from households who replaced toxic laundry plastic with Sun Power Bio-Pods.
          </p>
        </div>

        {/* Rating Breakdown Banner */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 mb-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-4 text-center md:text-left space-y-1">
            <span className="text-5xl font-black text-white font-mono">4.9</span>
            <div className="flex justify-center md:justify-start text-amber-400 gap-1 my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-400">Based on 14,280 verified customer reviews</p>
          </div>

          <div className="md:col-span-8 space-y-2">
            {[
              { stars: 5, pct: '94%', count: '13,420' },
              { stars: 4, pct: '5%', count: '710' },
              { stars: 3, pct: '1%', count: '150' },
            ].map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-12 text-slate-300 font-bold flex items-center gap-1">
                  {row.stars} <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </span>
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
                    style={{ width: row.pct }}
                  />
                </div>
                <span className="w-12 text-right text-slate-500 font-mono">{row.pct}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <div key={rev.id} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">{rev.date}</span>
                </div>

                <h4 className="text-base font-extrabold text-white">{rev.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-sky-950 text-sky-300 flex items-center justify-center font-bold text-xs border border-sky-800">
                    {rev.author[0]}
                  </div>
                  <div>
                    <span className="font-bold text-white block">{rev.author}</span>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-medium">
                      <CheckCircle className="w-3 h-3" /> Verified Buyer
                    </span>
                  </div>
                </div>

                <span className="text-[10px] text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                  {rev.productUsed}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
