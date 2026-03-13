import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { data } from "../data/data";
import { X, Menu, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "px-4 md:px-8" : "px-0 md:px-0"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl transition-all duration-300 ${
            scrolled
              ? "bg-card/80 backdrop-blur-xl border border-border rounded-2xl shadow-2xl"
              : "bg-transparent"
          }`}
        >
          <div className="px-6 h-20 flex justify-between items-center">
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
              {data.navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-sm font-medium text-muted hover:text-primary transition-colors relative"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center">
              <Link
                to="/contact-us"
                className="group flex items-center gap-2 px-5 py-2.5 bg-foreground text-background rounded-full font-semibold hover:bg-primary hover:text-white transition-all duration-300"
              >
                Let's Talk
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-foreground hover:bg-secondary rounded-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md md:hidden pt-28 px-6">
          <div className="flex flex-col space-y-6">
            {data.navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-semibold text-foreground hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact-us"
              onClick={() => setIsOpen(false)}
              className="w-full py-4 bg-primary text-white text-center rounded-xl font-bold text-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
