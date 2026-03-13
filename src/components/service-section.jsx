import { ArrowUpRight, Check } from "lucide-react";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function ServicesSection() {
  return (
    <SectionLayout className="bg-background">
      <SectionHeader
        subtitle="Our Expertise"
        title="Web Solutions for the Modern Era"
        description="We craft web-based solutions that blend aesthetic design with technical precision and scalability."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {data.services.map((service, index) => {
          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-200/60"
            >
              {/* Top accent */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Soft background glow */}
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />

              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-secondary text-primary shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-primary/20 group-hover:bg-primary/5">
                    <Icon size={26} strokeWidth={1.75} />
                  </div>

                  <span className="text-sm font-semibold tracking-[0.2em] text-muted uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mb-4">
                  <h3 className="text-2xl font-bold tracking-tight text-card-foreground transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h3>
                </div>

                <p className="mb-8 text-base leading-7 text-muted">
                  {service.description}
                </p>

                <div className="mt-auto">
                  <div className="rounded-2xl border border-border bg-secondary/50 p-5">
                    <ul className="space-y-3">
                      {service.features.slice(0, 3).map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-foreground"
                        >
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Check size={12} strokeWidth={2.5} />
                          </div>
                          <span className="leading-6 text-muted">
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
