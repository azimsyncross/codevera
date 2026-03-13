import SectionLayout from "./section-layout";
import { data } from "../data/data";
import { Link } from "react-router-dom";
import { ArrowRight, PlayCircle, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  const words = data.company.tagline.split(" ");
  const lastWord = words.slice(-1).join(" ");
  const restWords = words.slice(0, -1).join(" ");

  const stats = [
    { label: "Happy Clients", value: "200+" },
    { label: "Projects Delivered", value: "500+" },
    { label: "Tech Experts", value: "45+" },
    { label: "Years Experience", value: "10+" },
  ];

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(96,165,250,0.10),_transparent_30%),linear-gradient(to_bottom,_#ffffff,_#f8fafc,_#f9fafb)]" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 shadow-sm">
              <span className="flex h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="text-sm font-medium text-foreground">
                Innovative Web-Based Solutions
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl leading-tight">
              {restWords}{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {lastWord}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted lg:mx-0 md:text-xl">
              {data.company.description}
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link
                to="/contact-us"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto"
              >
                Start Your Project
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/service"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-7 py-4 text-base font-semibold text-foreground shadow-sm transition-all hover:bg-secondary sm:w-auto"
              >
                <PlayCircle size={18} />
                View Services
              </Link>
            </div>

            <div className="mt-8 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:justify-start">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-primary" />
                Custom Web Solutions
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-primary" />
                Fast Delivery
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-primary" />
                Scalable Architecture
              </div>
            </div>
          </div>

          {/* Right Visual Panel */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-4 shadow-2xl shadow-slate-200/60">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                alt="Team working on modern digital solutions"
                className="h-[260px] w-full rounded-[1.5rem] object-cover sm:h-[320px] lg:h-[420px]"
              />

              <div className="mt-4 grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-border bg-secondary/60 p-5 text-left"
                  >
                    <div className="text-2xl font-bold text-foreground md:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -left-4 top-8 hidden rounded-2xl border border-border bg-white/95 p-4 shadow-lg backdrop-blur md:block">
              <p className="text-sm font-semibold text-foreground">
                Trusted by growing brands
              </p>
              <p className="mt-1 text-sm text-muted">
                Building reliable products for modern businesses.
              </p>
            </div>

            <div className="absolute -right-0 bottom-16 hidden rounded-2xl border border-border bg-white/95 px-5 py-4 shadow-lg backdrop-blur md:block">
              <p className="text-sm text-muted">Project success rate</p>
              <p className="text-2xl font-bold text-foreground">98%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
