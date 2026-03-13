import SectionLayout from "./section-layout";
import { data } from "../data/data";

export default function IdentitySection() {
  return (
    <SectionLayout className="bg-background relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.about.identity.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="group relative bg-card/50 backdrop-blur-sm p-8 rounded-3xl border border-border hover:border-primary/50 transition-all duration-500 overflow-hidden hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-border group-hover:border-primary/30">
                  <Icon
                    size={26}
                    className="text-muted-foreground group-hover:text-primary transition-colors duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
