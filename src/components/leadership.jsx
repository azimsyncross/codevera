import { Mail, Phone, Quote } from "lucide-react";
import SectionLayout from "./section-layout";
import { data } from "../data/data";

export default function LeadershipSection() {
  const { leadership } = data.about;

  return (
    <SectionLayout className="bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-card rounded-3xl p-8 md:p-12 border border-border shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-primary rounded-full flex items-center justify-center border-8 border-background shadow-lg text-3xl font-bold text-white">
            {leadership.name.charAt(0)}
          </div>

          <div className="mt-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-1">
              {leadership.name}
            </h2>
            <p className="text-primary font-medium tracking-wide text-sm uppercase mb-10">
              {leadership.position}
            </p>

            <div className="relative mb-10">
              <Quote
                className="absolute -top-4 -left-2 text-primary/20 transform -scale-x-100"
                size={48}
              />
              <p className="relative z-10 text-lg md:text-xl text-muted leading-relaxed italic px-8">
                {leadership.bio}
              </p>
              <Quote
                className="absolute -bottom-8 -right-2 text-primary/20"
                size={48}
              />
            </div>

            {/* Contact Actions */}
            <div className="flex flex-wrap justify-center gap-4 pt-8 border-t border-border">
              <a
                href={`mailto:${leadership.contact.email}`}
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-secondary hover:bg-primary hover:text-white transition-all duration-300 group"
              >
                <Mail
                  size={18}
                  className="text-muted group-hover:text-white transition-colors"
                />
                <span className="text-sm font-medium text-foreground group-hover:text-white">
                  {leadership.contact.email}
                </span>
              </a>

              <a
                href={`tel:${leadership.contact.phone}`}
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-secondary hover:bg-primary hover:text-white transition-all duration-300 group"
              >
                <Phone
                  size={18}
                  className="text-muted group-hover:text-white transition-colors"
                />
                <span className="text-sm font-medium text-foreground group-hover:text-white">
                  {leadership.contact.phone}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
