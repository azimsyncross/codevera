import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Cookie, X } from "lucide-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6 transform transition-transform duration-500 translate-y-0">
      <div className="max-w-5xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[50px] pointer-events-none"></div>
          
          <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-primary relative z-10 shadow-inner">
            <Cookie size={24} />
          </div>
          
          <div className="flex-1 relative z-10">
            <h3 className="text-white font-heading font-bold text-lg mb-1">Your Privacy Matters</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies. Read our <Link to="/cookie-policy" className="text-primary hover:text-white transition-colors underline decoration-primary/50 underline-offset-4 relative z-20">Cookie Policy</Link> to learn more.
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto relative z-10">
            <button 
              onClick={handleDecline}
              className="flex-1 md:flex-none px-6 py-3 rounded-full border border-slate-700 text-slate-300 font-bold text-sm hover:bg-slate-800 hover:text-white transition-all focus:outline-none"
            >
              Decline
            </button>
            <button 
              onClick={handleAccept}
              className="flex-1 md:flex-none px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all focus:outline-none"
            >
              Accept All
            </button>
          </div>
          
          <button 
            onClick={handleDecline} 
            className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors z-10 p-2"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
