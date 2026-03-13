import SectionLayout from "./section-layout";
import { Sparkles, ArrowRight } from "lucide-react";
import { data } from "../data/data";
import contactInfo from "../data/contactInfo";

export default function AboutHero() {
  const { hero } = data.about;

  return (
    <SectionLayout className="bg-background overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full border border-border mb-8 backdrop-blur-md">
            <Sparkles size={14} className="text-primary" />
            <span className="text-primary font-bold text-xs uppercase tracking-widest">
              {hero.subtitle}
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
            We are{" "}
            <span className="text-transparent bg-clip-text bg-linear-to- from-primary to-accent">
              {contactInfo.companyNameShort}
            </span>
            . <br />
            {hero.title}
          </h2>

          <p className="text-lg text-muted mb-10 leading-relaxed max-w-lg">
            {hero.description}
          </p>

          <div className="flex gap-8 border-t border-border pt-8">
            <div>
              <span className="block text-4xl font-bold text-foreground">
                10+
              </span>
              <span className="text-sm text-muted font-medium uppercase tracking-wider">
                Years Exp.
              </span>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <span className="block text-4xl font-bold text-foreground">
                500+
              </span>
              <span className="text-sm text-muted font-medium uppercase tracking-wider">
                Web Projects
              </span>
            </div>
          </div>
        </div>

        {/* Visual Grid */}
        <div className="relative">
          {/* Abstract Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-2 gap-4 relative z-10">
            <div className="space-y-4 mt-12">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
                alt="Team"
                className="h-56 w-full object-cover rounded-2xl border border-white/10 shadow-2xl hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="p-6 bg-card border border-border rounded-2xl shadow-xl">
                <div className="text-4xl font-bold text-primary mb-1">98%</div>
                <div className="text-xs text-muted uppercase">
                  Client Satisfaction Rate
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="h-40 w-full bg-linear-to-br from-primary to-accent rounded-2xl flex items-center justify-center p-6 text-white text-center">
                <span className="font-bold text-lg leading-tight">
                  Crafting Web Excellence
                </span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600"
                alt="Meeting"
                className="h-64 w-full object-cover rounded-2xl border border-white/10 shadow-2xl hover:scale-[1.02] transition-transform duration-500 grayscale hover:grayscale-0"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
