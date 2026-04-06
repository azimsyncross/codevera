import { ArrowUpRight, Check } from "lucide-react";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function ServicesSection() {
  return (
    <SectionLayout className="bg-slate-50 relative z-10">
      <SectionHeader
        subtitle="Our Expertise"
        title="Solutions for Modern Brands"
        description="We craft web-based solutions that blend aesthetic design with technical precision, ensuring scalability and peak performance."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 mt-12">
        {data.services.map((service, index) => {
          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/20 hover:shadow-soft"
            >
              {/* Soft background glow */}
              <div className="absolute top-0 right-0 h-64 w-64 -translate-y-1/2 translate-x-1/3 rounded-full bg-primary/5 blur-[80px] transition-all duration-700 group-hover:bg-primary/20 group-hover:scale-150" />

              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 text-slate-700 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:rotate-3 group-hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]">
                    <Icon size={24} strokeWidth={2} />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-slate-300 transition-colors group-hover:text-primary/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mb-4">
                  <h3 className="text-2xl font-heading font-extrabold tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                </div>

                <p className="mb-8 text-base leading-relaxed text-slate-600 font-medium">
                  {service.description}
                </p>

                <div className="mt-auto">
                  <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100/50">
                    <ul className="space-y-4">
                      {service.features.slice(0, 3).map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3"
                        >
                          <div className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                            <Check size={10} strokeWidth={3} />
                          </div>
                          <span className="text-sm font-medium leading-6 text-slate-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
