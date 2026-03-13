import { useState } from "react";
import { data } from "../data/data";
import { ChevronRight, ChevronLeft, Quote, Star } from "lucide-react";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % data.testimonials.length);
  const prev = () =>
    setCurrent(
      (current - 1 + data.testimonials.length) % data.testimonials.length,
    );

  const testimonial = data.testimonials[current];

  return (
    <SectionLayout className="bg-secondary/20">
      <SectionHeader
        subtitle="Testimonials"
        title="Trusted by Our Clients"
        description="Here is what our partners have to say about the web solutions we've delivered."
      />

      <div className="max-w-5xl mx-auto">
        {/* Main Active Card */}
        <div className="relative bg-card rounded-3xl p-8 md:p-16 border border-border shadow-2xl mb-12">
          <div className="absolute top-8 left-8 opacity-10">
            <Quote size={80} className="text-primary" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Stars */}
            <div className="flex gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-primary text-primary" size={20} />
              ))}
            </div>

            <p className="text-2xl md:text-3xl font-medium text-foreground mb-10 leading-relaxed italic">
              "{testimonial.quote}"
            </p>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white mb-4">
                {testimonial.author.charAt(0)}
              </div>
              <div className="text-lg font-bold text-foreground">
                {testimonial.author}
              </div>
              <div className="text-muted text-sm">
                {testimonial.position},{" "}
                <span className="text-primary">{testimonial.company}</span>
              </div>
            </div>
          </div>

          {/* Navigation Buttons (Absolute) */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background border border-border hover:border-primary text-muted hover:text-primary transition-all md:-left-6 shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-background border border-border hover:border-primary text-muted hover:text-primary transition-all md:-right-6 shadow-lg"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Small Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-50 hover:opacity-100 transition-opacity duration-300">
          {data.testimonials.slice(0, 3).map((item, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`text-left p-6 rounded-2xl bg-card border transition-all ${
                index === current
                  ? "border-primary ring-1 ring-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <p className="text-xs text-muted mb-3 line-clamp-2">
                "{item.quote}"
              </p>
              <div className="font-bold text-foreground text-sm">
                {item.company}
              </div>
            </button>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
