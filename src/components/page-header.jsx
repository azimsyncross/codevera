import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageHeader({ title, breadcrumb }) {
  return (
    <div className="relative pt-40 pb-20 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-full bg-secondary/50 backdrop-blur-md border border-border mb-8">
          <Link
            to="/"
            className="text-muted hover:text-primary transition-colors flex items-center gap-2 text-sm"
          >
            <Home size={14} />
            Home
          </Link>
          <ChevronRight size={14} className="text-muted/50" />
          <span className="text-primary font-medium text-sm">
            {breadcrumb || title}
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight mb-6">
          {title}
        </h1>

        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto rounded-full opacity-50" />
      </div>
    </div>
  );
}
