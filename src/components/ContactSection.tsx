'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, Building2, Package } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formType, setFormType] = useState<'sample' | 'wholesale'>('sample');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    address: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '', address: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950 border border-sky-800 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Building2 className="w-3.5 h-3.5" /> B2B & Wholesale Partnerships
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Request Free Samples or <span className="text-gradient">Wholesale Quotes</span>
          </h2>
          <p className="text-slate-400 text-base mt-4">
            Stock Sun Power Bio-Pods in your eco-grocery store, hotel, spa, or laundromat. Free sample kits delivered in 2 business days.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6 glass-panel p-8 rounded-3xl border border-slate-800">
            <h3 className="text-xl font-extrabold text-white">Sun Power HQ & Solar Lab</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our eco-labs formulation headquarters in California partners with zero-waste retailers, organic markets, hospitality groups, and laundry services worldwide.
            </p>

            <div className="space-y-4 text-xs pt-2">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-2.5 rounded-xl bg-amber-950 text-amber-400 border border-amber-800">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Innovation Center</strong>
                  <span>742 Sun Power Way, Solar Suite 400, SF, CA</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Wholesale Email</strong>
                  <span>wholesale@sunpowerwash.com</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-2.5 rounded-xl bg-teal-950 text-teal-400 border border-teal-800">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Direct Line</strong>
                  <span>+1 (800) 555-SUNPOWER</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 space-y-1">
              <span className="font-bold text-amber-400 block">⚡ Quick Response Guarantee:</span>
              <p>Wholesale sample requests processed within 24 hours.</p>
            </div>
          </div>

          {/* Right Interactive Form Column */}
          <div className="lg:col-span-7 glass-card p-8 rounded-3xl border border-slate-800 space-y-6">
            
            {/* Form Toggle */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFormType('sample')}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                  formType === 'sample'
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 border-sky-400 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>Free Sample Box</span>
              </button>

              <button
                type="button"
                onClick={() => setFormType('wholesale')}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                  formType === 'wholesale'
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 border-sky-400 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Bulk / Wholesale Pricing</span>
              </button>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/60 border border-emerald-800 text-center space-y-3 animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-xl font-bold text-white">Sample Request Received!</h4>
                <p className="text-xs text-emerald-200">
                  Thank you! Our wholesale team has dispatched your free Sun Power sample kit to your address. Check your inbox for confirmation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Business Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Company / Store Name</label>
                    <input
                      type="text"
                      placeholder="Green Grocers Co."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Shipping Address for Samples *</label>
                    <input
                      type="text"
                      required
                      placeholder="123 Main St, City, Zip"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Estimated Load / Quantity Needs</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your wash volume or store distribution request..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 font-extrabold text-sm py-4 px-6 rounded-xl shadow-xl shadow-sky-500/20 flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Sample & Quote Request</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
