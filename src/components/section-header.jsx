import { Sparkles } from "lucide-react";

export default function SectionHeader({
  subtitle,
  title,
  description,
  centered = true,
}) {
  const words = typeof title === "string" ? title.split(" ") : [];
  const lastWord = words.slice(-1).join(" ");
  const rest = words.slice(0, -1).join(" ");

  return (
    <div
      className={`mb-16 ${
        centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"
      }`}
    >
      {subtitle && (
        <div
          className={`mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 shadow-sm ${
            centered ? "" : ""
          }`}
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            {subtitle}
          </span>
        </div>
      )}

      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl leading-[1.1]">
        {rest}{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          {lastWord}
        </span>
      </h2>

      {description && (
        <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
          {description}
        </p>
      )}

      {centered ? (
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-border" />
          <div className="h-2.5 w-2.5 rounded-full bg-primary/70" />
          <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
        </div>
      ) : (
        <div className="mt-8 flex items-center gap-3">
          <div className="h-2.5 w-2.5 rounded-full bg-primary/70" />
          <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
        </div>
      )}
    </div>
  );
}
