import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";

export default function PricingSection() {
  const { header, tiers } = data.pricing;
  const [annual, setAnnual] = useState(true);

  return (
    <SectionLayout className="bg-white relative overflow-hidden z-10 pt-24 pb-24">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <SectionHeader
        subtitle={header.subtitle}
        title={header.title}
        description={header.description}
      />

      {/* Toggle */}
      <div className="flex justify-center mb-16 relative z-20 mt-8">
        <div className="bg-slate-100 p-1.5 rounded-full flex items-center shadow-inner border border-slate-200/50">
          <button
            onClick={() => setAnnual(false)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${!annual ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${annual ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Annually
            <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold">Save 20%</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 relative z-10 max-w-7xl mx-auto items-end pt-4">
        {tiers.map((tier) => {
          // Mock annual calculation for demo purposes
          const basePrice = parseInt(tier.price.replace(/,/g, ''));
          const displayPrice = annual && !isNaN(basePrice) ? Math.floor(basePrice * 0.8) : tier.price;
          
          return (
          <div
            key={tier.id}
            className={`
              relative flex flex-col p-8 md:p-10 rounded-[2.5rem] transition-all duration-500 h-full border group
              ${
                tier.isPopular
                  ? "bg-slate-900 border-slate-800 shadow-2xl md:-translate-y-8 z-20"
                  : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-soft"
              }
            `}
          >
            {/* Popular Badge */}
            {tier.isPopular && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg flex items-center gap-2 border border-white/20">
                <Sparkles size={14} fill="currentColor" />
                Recommended
              </div>
            )}

            {/* Header */}
            <div className="mb-8">
              <h3 className={`text-xl font-heading font-bold mb-4 ${tier.isPopular ? 'text-white' : 'text-slate-900'}`}>
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-4">
                {tier.price !== "Custom" && (
                  <span className={`text-2xl font-bold ${tier.isPopular ? 'text-slate-400' : 'text-slate-400'}`}>$</span>
                )}
                <span className={`text-5xl lg:text-6xl font-heading font-black tracking-tight ${tier.isPopular ? 'text-white' : 'text-slate-900'}`}>
                  {displayPrice}
                </span>
                <span className={`text-sm font-medium ml-1 ${tier.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                  {tier.price === "Custom" ? "" : annual ? "/mo, billed annually" : "/mo"}
                </span>
              </div>
              <p className={`text-sm leading-relaxed font-medium ${tier.isPopular ? 'text-slate-400' : 'text-slate-600'}`}>
                {tier.description}
              </p>
            </div>

            {/* Features List */}
            <ul className="flex-1 space-y-4 mb-10">
              {tier.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div
                    className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      tier.isPopular
                        ? "bg-primary/20 text-primary"
                        : "bg-emerald-100 text-emerald-600"
                    }`}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className={`text-sm font-medium ${tier.isPopular ? 'text-slate-300' : 'text-slate-700'}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <Link
              to="/contact-us"
              className={`
                w-full py-4 rounded-full font-bold text-lg text-center transition-all duration-300 flex items-center justify-center gap-2
                ${
                  tier.isPopular
                    ? "bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                    : "bg-slate-50 text-slate-900 border border-slate-200 hover:bg-slate-100"
                }
              `}
            >
              {tier.buttonText}
            </Link>
          </div>
        )})}
      </div>
    </SectionLayout>
  );
}
