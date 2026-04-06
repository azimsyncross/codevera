import { Link } from "react-router-dom";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function HowWeWorkSection() {
  return (
    <SectionLayout className="bg-slate-50 relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent opacity-80 pointer-events-none" />

      <SectionHeader
        subtitle="Our Process"
        title="From Vision to Launch"
        description="Our refined methodology guarantees speed, precision, and top-tier product quality from kickoff to deployment."
      />

      <div className="relative max-w-6xl mx-auto mt-16 z-10">
        {/* Connector Line (Desktop) */}
        <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {data.process.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group">
                {/* Step Card */}
                <div className="flex flex-col items-center text-center relative z-10">
                  {/* Icon Bubble */}
                  <div className="relative mb-8">
                    <div className="w-24 h-24 rounded-3xl bg-white border border-slate-100 shadow-sm flex items-center justify-center transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(79,70,229,0.2)] group-hover:border-primary/20">
                      <div className="w-16 h-16 rounded-2xl bg-slate-50 group-hover:bg-primary/5 flex items-center justify-center transition-colors">
                        <Icon strokeWidth={1.5} className="text-slate-700 w-8 h-8 group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </div>
                    {/* Number Badge */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm border-4 border-slate-50 shadow-sm group-hover:bg-primary transition-colors">
                      {index + 1}
                    </div>
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl font-heading font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-[260px] font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Mobile Connector */}
                {index < data.process.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 mb-4">
                    <ArrowDown className="text-slate-300" size={24} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-24 relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-slate-900 to-slate-800 p-10 md:p-14 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 group shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-heading font-bold text-white mb-3">
              Ready to accelerate your growth?
            </h3>
            <p className="text-slate-400 text-lg">
              Book a strategic consultation to outline your solution architecture.
            </p>
          </div>

          <Link
            to="/contact-us"
            className="relative z-10 flex-shrink-0 px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2 shadow-lg"
          >
            Start Now <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </SectionLayout>
  );
}
