import { Link } from "react-router-dom";
import { data } from "../data/data";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function HowWeWorkSection() {
  return (
    <SectionLayout className="bg-background relative">
      <SectionHeader
        subtitle="Our Process"
        title="From Vision to Launch"
        description="A proven methodology that combines strategic thinking with technical excellence to deliver outstanding web solutions."
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Connector Line (Desktop) */}
        <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-linear-to-r from-transparent via-primary/30 to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.process.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group">
                {/* Step Card */}
                <div className="flex flex-col items-center text-center relative z-10">
                  {/* Icon Bubble */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-card border border-border group-hover:border-primary/50 shadow-lg flex items-center justify-center transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_-10px_var(--color-primary)]">
                      <Icon className="text-primary w-8 h-8" />
                    </div>
                    {/* Number Badge */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm border-4 border-background">
                      {index + 1}
                    </div>
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed max-w-[250px]">
                    {step.description}
                  </p>
                </div>

                {/* Mobile Connector */}
                {index < data.process.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowDown className="text-muted/20" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-20 relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 group">
          <div className="absolute inset-0 bg-linear-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-card-foreground mb-2">
              Ready to start your project?
            </h3>
            <p className="text-muted">
              Book a free consultation to discuss your web solution
              requirements.
            </p>
          </div>

          <Link
            to="/contact-us"
            className="relative z-10 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/25"
          >
            Start Now <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </SectionLayout>
  );
}
