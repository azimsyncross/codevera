import React from "react";
import { Link } from "react-router-dom";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";

export default function PricingSection() {
  const { header, tiers } = data.pricing;

  return (
    <SectionLayout className="bg-background relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <SectionHeader
        subtitle={header.subtitle}
        title={header.title}
        description={header.description}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 max-w-7xl mx-auto items-center">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`
              relative flex flex-col p-8 rounded-3xl transition-all duration-300 h-full border
              ${
                tier.isPopular
                  ? "bg-card/80 backdrop-blur-xl border-primary shadow-[0_0_40px_-10px_rgba(59,130,246,0.3)] z-10 scale-105"
                  : "bg-card/40 backdrop-blur-sm border-border hover:border-border/80 hover:bg-card/60"
              }
            `}
          >
            {/* Popular Badge */}
            {tier.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg flex items-center gap-2">
                <Sparkles size={12} fill="currentColor" />
                Most Popular
              </div>
            )}

            {/* Header */}
            <div className="mb-8 text-center md:text-left">
              <h3 className="text-lg font-medium text-primary mb-2">
                {tier.name}
              </h3>
              <div className="flex items-baseline justify-center md:justify-start gap-1 mb-4">
                <span className="text-4xl md:text-5xl font-bold text-foreground">
                  {tier.price === "Custom" ? "" : "$"}
                  {tier.price}
                </span>
                <span className="text-muted text-sm">{tier.period}</span>
              </div>
              <p className="text-muted text-sm leading-relaxed min-h-10">
                {tier.description}
              </p>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-border mb-8" />

            {/* Features List */}
            <ul className="flex-1 space-y-4 mb-8">
              {tier.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      tier.isPopular
                        ? "bg-primary text-white"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-sm text-foreground/90">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <Link
              to="/contact-us"
              className={`
                w-full py-4 rounded-xl font-bold text-center transition-all duration-300 flex items-center justify-center gap-2 group
                ${
                  tier.isPopular
                    ? "bg-primary text-white hover:bg-primary/90"
                    : "bg-secondary text-foreground hover:bg-foreground hover:text-background"
                }
              `}
            >
              {tier.buttonText}
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
