import {
  MessageCircle,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import SectionLayout from "./section-layout";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <SectionLayout
      className="relative overflow-hidden bg-slate-50 py-28 sm:py-32"
      fullWidth
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[3rem] bg-slate-900 shadow-2xl relative">
          
          {/* Ambient Lighting Background within CTA */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/4 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
            <div className="absolute right-0 bottom-0 h-[500px] w-[500px] translate-x-1/3 translate-y-1/3 rounded-full bg-accent/20 blur-[120px]" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
          </div>

          <div className="grid items-center gap-12 p-10 sm:p-14 lg:grid-cols-[1.2fr_0.8fr] lg:p-20 relative z-10">
            {/* Left content */}
            <div>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-800/50 px-5 py-2.5 shadow-sm backdrop-blur-sm">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                  <MessageCircle size={12} strokeWidth={3} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                  Let’s Work Together
                </span>
              </div>

              <h2 className="text-4xl font-heading font-black tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.1]">
                Ready to build your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  next digital empire?
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 font-medium">
                Join bold businesses improving their online presence with
                modern, scalable, and conversion-focused web solutions built for
                exponential growth.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] group"
                >
                  Start Project
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/service"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-bold text-white transition-all hover:bg-slate-700 hover:border-slate-600"
                >
                  <Calendar size={20} className="text-slate-400" />
                  View Services
                </Link>
              </div>

              <div className="mt-10 flex flex-col gap-4 text-sm font-medium text-slate-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary" />
                  Strategy-first approach
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary" />
                  Fast delivery
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-primary" />
                  Built to scale
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="relative lg:ml-auto w-full max-w-md">
              <div className="rounded-[2.5rem] border border-slate-700/50 bg-slate-800/40 p-2 shadow-2xl backdrop-blur-md">
                <div className="rounded-[2rem] border border-slate-700/80 bg-slate-800 p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
                    By the numbers
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between gap-4 border-b border-slate-700 pb-6">
                      <div>
                        <p className="text-lg font-bold text-white">
                          Projects Delivered
                        </p>
                        <p className="mt-1 text-sm text-slate-400 font-medium tracking-wide">
                          Across 20+ industries.
                        </p>
                      </div>
                      <span className="text-3xl font-heading font-black text-white">
                        500<span className="text-primary">+</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-b border-slate-700 pb-6">
                      <div>
                        <p className="text-lg font-bold text-white">
                          Client Satisfaction
                        </p>
                        <p className="mt-1 text-sm text-slate-400 font-medium tracking-wide">
                          Trusted by growing brands.
                        </p>
                      </div>
                      <span className="text-3xl font-heading font-black text-white">
                        98<span className="text-primary">%</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-lg font-bold text-white">
                          Experience
                        </p>
                        <p className="mt-1 text-sm text-slate-400 font-medium tracking-wide">
                          Deep technical expertise.
                        </p>
                      </div>
                      <span className="text-3xl font-heading font-black text-white">
                        10<span className="text-primary">+</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </SectionLayout>
  );
}
