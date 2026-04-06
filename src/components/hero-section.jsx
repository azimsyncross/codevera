import { data } from "../data/data";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle, CheckCircle2, Shield, Zap, Globe } from "lucide-react";

export default function HeroSection() {
  const words = data.company.tagline.split(" ");
  const lastWord = words.slice(-1).join(" ");
  const restWords = words.slice(0, -1).join(" ");

  const stats = [
    { label: "Client Satisfaction", value: "99%", icon: <Shield size={18} className="text-primary mb-2" /> },
    { label: "Successful Projects", value: "500+", icon: <Globe size={18} className="text-primary mb-2" /> },
    { label: "Expert Developers", value: "45+", icon: <Zap size={18} className="text-primary mb-2" /> },
  ];

  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-20 lg:pt-32 lg:pb-28">
      {/* Abstract Modern Background */}
      <div className="absolute inset-0 -z-10 bg-background mix-blend-multiply">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[120px] opacity-70"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[100px] opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_#ffffff_100%)] opacity-80 backdrop-blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Content Area */}
          <div className="lg:col-span-6 text-center lg:text-left mt-8 lg:mt-0">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 shadow-sm mb-8 animate-[fade-in-up_0.5s_ease-out]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide text-slate-700 uppercase">
                Voted #1 Web Agency 2026
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-heading font-extrabold tracking-tight text-foreground leading-[1.1] mb-6 drop-shadow-sm">
              {restWords}{" "}
              <span className="text-gradient inline-block">
                {lastWord}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 font-medium">
              {data.company.description} We build high-converting, scalable applications for bold brands.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-12">
              <Link
                to="/contact-us"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-glow flex items-center justify-center gap-2 group"
              >
                Start Your Project
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/service"
                className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-full font-bold text-lg hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2 group"
              >
                <PlayCircle size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
                See Our Work
              </Link>
            </div>

            {/* Features list */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                Fixed Pricing
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                Lightning Fast Delivery
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                Money-back Guarantee
              </div>
            </div>
          </div>

          {/* Right Visual Area */}
          <div className="lg:col-span-6 relative perspective-1000">
            {/* Main Image Container */}
            <div className="relative rounded-[2.5rem] bg-white p-2 md:p-4 shadow-2xl shadow-primary/10 border border-slate-100 transform lg:rotate-y-[-5deg] lg:rotate-x-[5deg] hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-700 ease-out z-10 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-accent/5 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                alt="Digital Agency Dashboard"
                className="rounded-[2rem] w-full object-cover h-[350px] md:h-[450px] lg:h-[500px] shadow-inner"
              />
              
              {/* Floating Element 1 - Revenue Growth */}
              <div className="absolute -left-6 top-1/4 glass border border-white/40 p-4 rounded-2xl shadow-soft hidden md:flex items-center gap-4 animate-float">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 font-bold text-xl">
                  ↑
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Growth</p>
                  <p className="text-xl font-heading font-bold text-foreground">+127%</p>
                </div>
              </div>

              {/* Floating Element 2 - Satisfaction */}
              <div className="absolute -right-6 bottom-1/4 glass border border-white/40 p-4 rounded-2xl shadow-soft hidden md:block animate-float-delayed">
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-bold text-foreground">Top Rated Agency</p>
              </div>
            </div>

            {/* Bottom Stats Row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
                  {stat.icon}
                  <div className="text-xl md:text-2xl font-heading font-extrabold text-foreground">{stat.value}</div>
                  <div className="text-[10px] md:text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 6s ease-in-out infinite; animation-delay: 3s; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </section>
  );
}
