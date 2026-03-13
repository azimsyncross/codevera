import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";

export default function NarrativeSection() {
  return (
    <SectionLayout className="bg-background relative overflow-hidden">
      <SectionHeader
        subtitle="The Big Picture"
        title="Driving Future Innovation"
        description="We don't just follow trends; we set the pace for what's next in web-based solutions."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 max-w-7xl mx-auto">
        {data.about.narrative.map((item, index) => (
          <div
            key={index}
            className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-colors duration-500 overflow-hidden h-full"
          >
            {/* Hover Gradient */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Large Background Number */}
            <div className="absolute -bottom-4 -right-4 text-9xl font-bold text-foreground/0.3 group-hover:text-primary/5 transition-colors select-none leading-none">
              0{index + 1}
            </div>

            <div className="relative z-10">
              <div className="w-12 h-1 bg-primary rounded-full mb-6 group-hover:w-20 transition-all duration-300" />

              <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-muted leading-relaxed">
                {item.title === "Our Story" && (
                  <span className="font-bold text-foreground block mb-2">
                    {data.company.name}
                  </span>
                )}
                {item.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
