import {
  MessageCircle,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import SectionLayout from "./section-layout";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <SectionLayout
      className="relative overflow-hidden bg-background py-28 sm:py-32"
      fullWidth
    >
      {/* Soft ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute left-0 top-1/3 h-64 w-64 rounded-full bg-accent/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-xl shadow-slate-200/50">
          <div className="grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
            {/* Left content */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 shadow-sm">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MessageCircle size={14} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Let’s Work Together
                </span>
              </div>

              <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl leading-[1.05]">
                Ready to build your{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  next digital product?
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                Join 500+ businesses improving their online presence with
                modern, scalable, and conversion-focused web solutions built for
                growth.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  <MessageCircle size={18} />
                  Let&apos;s Talk
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/service"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-7 py-4 text-sm font-semibold text-foreground transition-all hover:border-primary/20 hover:bg-secondary"
                >
                  <Calendar size={18} />
                  View Services
                </Link>
              </div>

              <div className="mt-8 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" />
                  Strategy-first approach
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" />
                  Fast and reliable delivery
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" />
                  Built to scale
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="relative">
              <div className="rounded-[1.75rem] border border-border bg-secondary/40 p-6 shadow-sm">
                <div className="rounded-3xl border border-border bg-white p-6 shadow-sm">
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
                    Why teams choose us
                  </p>

                  <div className="mt-6 space-y-5">
                    <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                      <div>
                        <p className="text-base font-semibold text-foreground">
                          Projects Delivered
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          Proven execution across multiple industries.
                        </p>
                      </div>
                      <span className="text-2xl font-bold text-foreground">
                        500+
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                      <div>
                        <p className="text-base font-semibold text-foreground">
                          Client Satisfaction
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          Trusted by brands that value quality and speed.
                        </p>
                      </div>
                      <span className="text-2xl font-bold text-foreground">
                        98%
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-base font-semibold text-foreground">
                          Years of Experience
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          Deep expertise in strategy, design, and development.
                        </p>
                      </div>
                      <span className="text-2xl font-bold text-foreground">
                        10+
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-border bg-white px-5 py-4 text-sm text-muted shadow-sm">
                  From idea to launch, we help businesses turn ambitious
                  concepts into polished digital products.
                </div>
              </div>
            </div>
          </div>

          {/* Bottom trust strip */}
          <div className="border-t border-border bg-secondary/30 px-8 py-5 sm:px-10 lg:px-14">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted sm:gap-6">
              <span>Strategy</span>
              <div className="h-1.5 w-1.5 rounded-full bg-primary/70" />
              <span>Design</span>
              <div className="h-1.5 w-1.5 rounded-full bg-primary/70" />
              <span>Development</span>
              <div className="h-1.5 w-1.5 rounded-full bg-primary/70" />
              <span>Launch</span>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
