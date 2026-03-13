import { ExternalLink, MapPin } from "lucide-react";
import SectionLayout from "./section-layout";

export default function MapSection() {
  return (
    <div className="w-full h-[500px] relative overflow-hidden bg-background border-y border-border">
      {/* Map Filter for Dark Mode */}
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        title="Office Location"
        src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(VoxElite)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
        className="relative z-0 opacity-70 grayscale contrast-[1.1] invert-[.9] hue-rotate-180"
        style={{ mixBlendMode: "luminosity" }}
      ></iframe>

      {/* Gradient Overlay for seamless integration */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background via-transparent to-background/20" />

      {/* Floating Glass Card */}
      <div className="absolute bottom-10 left-4 right-4 md:left-10 md:right-auto md:w-96 bg-card/80 backdrop-blur-xl p-8 rounded-2xl border border-border/50 shadow-2xl z-20">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/20 text-primary rounded-lg">
            <MapPin size={24} />
          </div>
          <div>
            <h4 className="font-bold text-foreground text-lg mb-2">
              Our Headquarters
            </h4>
            <p className="text-muted text-sm mb-6 leading-relaxed">
              123 Digital Avenue, Tech District
              <br />
              New York, NY 10012
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:underline"
            >
              Get Directions <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
