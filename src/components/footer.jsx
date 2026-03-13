import contactInfo from "../data/contactInfo";
import { data } from "../data/data";
import { Building2, User, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background text-foreground relative overflow-hidden border-t border-border pt-20 pb-10">
      {/* Ambient Footer Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-auto h-24 rounded-xl"
              />
            </div>
            <p className="text-muted text-sm leading-relaxed">
              {contactInfo.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {data.navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.path}
                    className="text-muted hover:text-primary transition-colors flex items-center group text-sm"
                  >
                    <ArrowRight
                      size={14}
                      className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary"
                    />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-foreground mb-6">Legal</h3>
            <ul className="space-y-3">
              {data.footer.quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.path}
                    className="text-muted hover:text-primary transition-colors flex items-center group text-sm"
                  >
                    <ArrowRight
                      size={14}
                      className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary"
                    />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-foreground mb-6">Contact</h3>
            <div className="space-y-4 text-sm">
              {[
                { icon: Building2, text: contactInfo.companyName, href: null },
                { icon: User, text: contactInfo.contactPerson, href: null },
                {
                  icon: Mail,
                  text: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                {
                  icon: Phone,
                  text: contactInfo.phone,
                  href: `tel:${contactInfo.phone}`,
                },
                { icon: MapPin, text: contactInfo.address, href: null },
              ].map((item, i) => (
                <div key={i} className="flex items-start group">
                  <item.icon
                    size={16}
                    className="text-muted group-hover:text-primary transition-colors mt-0.5 shrink-0"
                  />
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-muted hover:text-primary ml-3 leading-relaxed transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-muted ml-3 leading-relaxed group-hover:text-foreground transition-colors">
                      {item.text}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} {contactInfo.companyNameShort}.
            All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {/* Payment Icons - Using simple placeholders that fit theme */}
            {[
              { name: "Visa", image: "visa.svg" },
              { name: "Mastercard", image: "mastercard.svg" },
            ].map((card) => (
              <div
                key={card.name}
                className="px-2 py-1 bg-card border border-border rounded text-[10px] font-bold text-muted uppercase tracking-wider"
              >
                <img src={card.image} alt={card.name} className="h-5 w-auto " />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
