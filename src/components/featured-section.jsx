import { Check, Sparkles, ArrowUpRight } from "lucide-react";
import { data } from "../data/data";
import SectionLayout from "./section-layout";
import { Link } from "react-router-dom";

export default function FeaturedServicesDeep() {
  return (
    <SectionLayout className="bg-secondary/20">
      <div className="relative z-10 space-y-28">
        {data.featuredServices.map((service, index) => (
          <div
            key={index}
            className={`grid items-center gap-14 lg:grid-cols-2 ${
              index % 2 === 1 ? "lg:grid-flow-dense" : ""
            }`}
          >
            {/* Text Content */}
            <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 shadow-sm">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Sparkles size={14} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {service.category}
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl leading-[1.1]">
                {service.title}
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {service.description}
              </p>

              <div className="mt-8 space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="group flex gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm transition-all duration-300 hover:border-primary/20 hover:shadow-md"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <Check size={16} strokeWidth={2.8} />
                    </div>

                    <div>
                      <h4 className="text-base font-semibold text-foreground">
                        {benefit.title}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-all hover:gap-3 hover:text-primary"
                >
                  Discuss this service
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Visual Panel */}
            <div
              className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-6 shadow-xl shadow-slate-200/50">
                {/* Ambient gradients */}
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

                <div className="relative z-10 flex min-h-[420px] flex-col justify-between">
                  {/* Main Stat Card */}
                  <div className="max-w-xs rounded-3xl border border-border bg-secondary/40 p-6 shadow-sm">
                    <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
                      {service.stat.label}
                    </p>
                    <h3 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                      {service.stat.value}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      Measurable outcomes designed to improve business
                      performance and long-term growth.
                    </p>
                  </div>

                  {/* Metric grid */}
                  <div className="mt-10 grid grid-cols-2 gap-4">
                    {[
                      { label: "Performance", value: "+45%" },
                      { label: "Scalability", value: "2.5x" },
                      { label: "Uptime", value: "99.9%" },
                      { label: "Code Quality", value: "5.0" },
                    ].map((metric, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20"
                      >
                        <div className="text-2xl font-bold tracking-tight text-foreground">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-sm text-muted">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom info strip */}
                  <div className="mt-6 rounded-2xl border border-border bg-secondary/40 px-5 py-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Tailored for business growth
                        </p>
                        <p className="text-sm text-muted">
                          Built with performance, clarity, and scalability in
                          mind.
                        </p>
                      </div>
                      <div className="text-sm font-semibold text-primary">
                        Premium delivery
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
