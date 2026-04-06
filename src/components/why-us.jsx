import { CheckCircle2 } from "lucide-react";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function WhyUsSection() {
  const metrics = [
    { label: "Strategy & Planning", pct: "100%" },
    { label: "UI/UX Design", pct: "95%" },
    { label: "Web Development", pct: "99%" },
  ];

  return (
    <SectionLayout className="bg-white relative z-20">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        {/* Left Side */}
        <div className="relative">
          <SectionHeader
            centered={false}
            subtitle="Why Choose Us"
            title="We Build Trust Through Delivery"
            description="Our approach combines technical excellence with creative design to deliver scalable web solutions that drive real business results."
          />

          <div className="space-y-6 mt-8">
            {metrics.map((skill, i) => (
              <div
                key={i}
                className="group"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700 tracking-wide">
                    {skill.label}
                  </span>
                  <span className="text-sm font-extrabold text-primary">
                    {skill.pct}
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-1000 ease-out relative overflow-hidden"
                    style={{ width: skill.pct }}
                  >
                    <div className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[2rem] bg-slate-900 p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
            <div className="grid gap-8 sm:grid-cols-3 relative z-10">
              <div>
                <p className="text-4xl font-heading font-black tracking-tight text-white mb-2">
                  10<span className="text-primary">+</span>
                </p>
                <p className="text-sm font-medium text-slate-400">Years of experience</p>
              </div>
              <div className="hidden sm:block w-px h-12 bg-slate-800 self-center justify-self-center"></div>
              <div>
                <p className="text-4xl font-heading font-black tracking-tight text-white mb-2">
                  500<span className="text-primary">+</span>
                </p>
                <p className="text-sm font-medium text-slate-400">Projects delivered</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="grid gap-6">
          {data.whyUs.slice(0, 3).map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group flex gap-6 rounded-3xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm transition-all duration-300 hover:border-primary/20 hover:shadow-soft"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-glow">
                  <Icon size={24} strokeWidth={2} />
                </div>
                
                <div>
                  <h3 className="mb-2 text-xl font-heading font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <style jsx>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </SectionLayout>
  );
}
