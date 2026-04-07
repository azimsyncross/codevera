import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { Send, ArrowUpRight } from "lucide-react";
import { data } from "../data/data";

export default function ContactSection() {
  const { section, info } = data.contactPage;

  return (
    <SectionLayout className="bg-background relative z-10">
      <SectionHeader
        subtitle={section.subtitle}
        title={section.title}
        description={section.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
        {/* Left Column: Info Cards */}
        <div className="lg:col-span-1 space-y-4">
          {info.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.link}
                className="flex items-start p-6 bg-card hover:bg-card/80 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 text-muted-foreground">
                  <Icon size={20} />
                </div>
                <div className="ml-5">
                  <h3 className="font-bold text-foreground text-lg mb-1 text-wrap">
                    {item.title}
                  </h3>
                  <p className="text-primary font-medium mb-1 text-sm wrap-anywhere">
                    {item.value}
                  </p>
                  <p className="text-xs text-muted">{item.subtext}</p>
                </div>
                <ArrowUpRight
                  className="ml-auto opacity-0 group-hover:opacity-100 text-primary transition-opacity"
                  size={16}
                />
              </a>
            );
          })}

          {/* Trust Badge */}
          <div className="mt-8 p-8 bg-linear-to-br from-primary to-accent rounded-3xl text-white relative overflow-hidden shadow-lg shadow-primary/20">
            <div className="relative z-10">
              <h4 className="font-bold text-2xl mb-2">Ready to build?</h4>
              <p className="text-white/80 text-sm">
                Join 500+ businesses thriving with our web solutions.
              </p>
            </div>
            {/* Decor */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Right Column: Dark Form */}
        <div className="lg:col-span-2">
          <form className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted/50 focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted/50 focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted/50 focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Subject
                </label>
                <div className="relative">
                  <select className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Web Development Project</option>
                    <option>Web Application Project</option>
                    <option>Career Opportunity</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Acme Inc."
                  className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted/50 focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                  Company Size
                </label>
                <select className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                  <option>1-10</option>
                  <option>11-50</option>
                  <option>51-200</option>
                  <option>200+</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2 mb-8">
              <label className="text-xs font-bold text-muted uppercase tracking-wider ml-1">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Tell us about your web solution requirements..."
                className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted/50 focus:bg-secondary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-10 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group"
            >
              <span>Send Message</span>
              <Send
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </button>
          </form>
        </div>
      </div>
    </SectionLayout>
  );
}
