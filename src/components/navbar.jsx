import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { data } from "../data/data";
import { X, Menu, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled ? "pt-4 px-4 md:px-8" : "pt-6 px-4 md:px-8"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl transition-all duration-500 ease-out ${
            scrolled
              ? "glass border-white/20 rounded-2xl shadow-soft"
              : "bg-transparent border border-transparent rounded-2xl"
          }`}
        >
          <div className={`px-6 transition-all duration-500 flex justify-between items-center ${scrolled ? "h-16" : "h-20"}`}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-auto h-16 rounded-xl"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {data.navigation.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-sm font-medium transition-all duration-300 relative group overflow-hidden ${
                      isActive ? "text-primary" : "text-slate-600 hover:text-foreground"
                    }`}
                  >
                    {item.name}
                    <span 
                      className={`absolute bottom-0 left-0 w-full h-[2px] bg-primary transform origin-left transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center">
              <Link
                to="/contact-us"
                className="group relative flex items-center gap-2 px-6 py-2.5 bg-foreground text-background rounded-full font-semibold overflow-hidden transition-all duration-300 hover:shadow-glow"
              >
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                  Let's Talk
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-foreground hover:bg-slate-100 rounded-xl transition-colors relative z-50"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-background/98 backdrop-blur-xl md:hidden pt-32 px-6 transition-all duration-500 ease-in-out origin-top ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"
        }`}
      >
        <div className="flex flex-col space-y-2">
          {data.navigation.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`text-3xl font-heading font-semibold py-4 border-b border-border/50 flex items-center justify-between group transition-all duration-300 ${
                  isActive ? "text-primary border-primary/20" : "text-slate-800 hover:text-primary"
                }`}
                style={{
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: isOpen ? `${index * 50}ms` : "0ms",
                }}
              >
                {item.name}
                <ArrowRight size={24} className={`opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all ${isActive ? "opacity-100 translate-x-0" : ""}`} />
              </Link>
            );
          })}
          <div 
            className="pt-8"
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              transitionDelay: isOpen ? `${data.navigation.length * 50}ms` : "0ms",
            }}
          >
            <Link
              to="/contact-us"
              className="flex items-center justify-center gap-3 w-full py-5 bg-foreground text-background hover:bg-primary transition-colors rounded-2xl font-bold text-lg"
            >
              Start Project <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
