import { CheckCircle2 } from "lucide-react";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function WhyUsSection() {
  const metrics = [
    { label: "Strategy & Planning", pct: "95%" },
    { label: "UI/UX Design", pct: "90%" },
    { label: "Web Development", pct: "98%" },
  ];

  return (
    <SectionLayout className="bg-secondary/30">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* Left Side */}
        <div>
          <SectionHeader
            centered={false}
            subtitle="Why Choose Us"
            title="We Build Trust Through Delivery"
            description="Our approach combines technical expertise with creative design to deliver exceptional web solutions that drive real business results."
          />

          <div className="space-y-5">
            {metrics.map((skill, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground sm:text-base">
                    {skill.label}
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {skill.pct}
                  </span>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: skill.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-white p-6 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <p className="text-3xl font-bold tracking-tight text-foreground">
                  10+
                </p>
                <p className="mt-1 text-sm text-muted">Years of experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-foreground">
                  500+
                </p>
                <p className="mt-1 text-sm text-muted">Projects delivered</p>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-foreground">
                  98%
                </p>
                <p className="mt-1 text-sm text-muted">Client satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="grid gap-5 sm:grid-cols-2">
          {data.whyUs.slice(0, 3).map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`group rounded-3xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-200/60 sm:col-span-2`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <Icon size={24} />
                </div>

                <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {item.title}
                </h3>

                <p className="mb-5 text-sm leading-7 text-muted">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <CheckCircle2 size={16} className="text-primary" />
                  Reliable and business-focused execution
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
}
