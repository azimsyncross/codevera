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
    <SectionLayout className="bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      
      <SectionHeader
        subtitle="Voices of Trust"
        title="Loved by Forward-Thinking Teams"
        description="Don't just take our word for it. Here is what leading professionals say about our web solutions."
      />

      <div className="max-w-5xl mx-auto mt-16 relative z-10">
        {/* Main Active Card */}
        <div className="relative bg-white rounded-[2.5rem] p-10 md:p-16 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-12 flex flex-col md:flex-row gap-12 items-center">
          
          {/* Quote Icon Background */}
          <div className="absolute top-10 left-10 md:left-16 opacity-[0.03] text-primary">
            <Quote size={120} />
          </div>

          <div className="relative z-10 flex-1">
            {/* Stars */}
            <div className="flex gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-amber-400 text-amber-400" size={20} />
              ))}
            </div>

            <p className="text-2xl md:text-3xl font-heading font-semibold text-slate-800 mb-10 leading-tight">
              "{testimonial.quote}"
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center md:items-start pl-0 md:pl-12 border-t md:border-t-0 md:border-l border-slate-100 pt-8 md:pt-0 min-w-[200px]">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-heading font-black text-white mb-6 shadow-lg shadow-primary/20 rotate-3">
              {testimonial.author.charAt(0)}
            </div>
            <div className="text-xl font-heading font-bold text-slate-900 mb-1">
              {testimonial.author}
            </div>
            <div className="text-slate-500 font-medium text-center md:text-left">
              {testimonial.position} <br/>
              <span className="text-primary font-bold">{testimonial.company}</span>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute -bottom-6 right-10 flex gap-4">
            <button
              onClick={prev}
              className="p-4 rounded-full bg-white border border-slate-100 shadow-lg hover:border-primary/30 text-slate-400 hover:text-primary transition-all hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="p-4 rounded-full bg-white border border-slate-100 shadow-lg hover:border-primary/30 text-slate-400 hover:text-primary transition-all hover:scale-105 active:scale-95"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Small Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.testimonials.slice(0, 3).map((item, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`text-left p-8 rounded-3xl transition-all duration-300 ${
                index === current
                  ? "bg-white border-2 border-primary/20 shadow-soft scale-[1.02]"
                  : "bg-white/50 border border-slate-100/50 hover:bg-white hover:border-slate-200 opacity-60 hover:opacity-100"
              }`}
            >
              <p className={`text-sm mb-4 line-clamp-3 font-medium ${index === current ? 'text-slate-700' : 'text-slate-500'}`}>
                "{item.quote}"
              </p>
              <div className={`font-heading font-bold ${index === current ? 'text-primary' : 'text-slate-900'}`}>
                {item.company}
              </div>
            </button>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
