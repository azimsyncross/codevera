import contactInfo from "../data/contactInfo";
import { data } from "../data/data";
import { ArrowUpRight, Mail, Phone, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 relative overflow-hidden pt-20 pb-10 border-t border-slate-900">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Top Mega Brand Layer */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-slate-800/60 mb-16 mt-8">
          <div>
            <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-heading font-black text-white tracking-tighter leading-none mb-6 drop-shadow-2xl">
              {contactInfo.companyNameShort || 'AGENCY'}
              <span className="text-primary">.</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl font-medium max-w-xl">
              Transforming ambitious ideas into exceptional digital experiences.
            </p>
          </div>
          
          <Link to="/contact-us" className="group flex flex-shrink-0 items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary text-white hover:bg-white hover:text-primary transition-all duration-500 hover:scale-105 shadow-[0_0_40px_rgba(79,70,229,0.3)]">
             <ArrowUpRight size={40} className="group-hover:rotate-45 transition-transform duration-500" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-heading font-bold text-white mb-8 uppercase tracking-widest text-sm">Reach Out</h3>
            <div className="space-y-6">
               <div className="group flex items-center gap-4">
                 <div className="w-14 h-14 rounded-full border border-slate-800 bg-slate-900/50 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-inner shrink-0">
                   <User size={18} className="text-slate-400 group-hover:text-white transition-colors" />
                 </div>
                 <div>
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{contactInfo.contactPersonRole || "Contact"}</p>
                   <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">{contactInfo.contactPerson}</p>
                 </div>
               </div>
               <a href={`mailto:${contactInfo.email}`} className="group flex items-center gap-4">
                 <div className="w-14 h-14 rounded-full border border-slate-800 bg-slate-900/50 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-inner shrink-0">
                   <Mail size={18} className="text-slate-400 group-hover:text-white transition-colors" />
                 </div>
                 <div className="overflow-hidden">
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email</p>
                   <p className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate">{contactInfo.email}</p>
                 </div>
               </a>
               <a href={`tel:${contactInfo.phone}`} className="group flex items-center gap-4">
                 <div className="w-14 h-14 rounded-full border border-slate-800 bg-slate-900/50 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-inner shrink-0">
                   <Phone size={18} className="text-slate-400 group-hover:text-white transition-colors" />
                 </div>
                 <div>
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Phone</p>
                   <p className="text-sm font-bold text-white group-hover:text-primary transition-colors">{contactInfo.phone}</p>
                 </div>
               </a>
               <div className="group flex items-center gap-4">
                 <div className="w-14 h-14 rounded-full border border-slate-800 bg-slate-900/50 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-inner shrink-0">
                   <MapPin size={18} className="text-slate-400 group-hover:text-white transition-colors" />
                 </div>
                 <div>
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Office</p>
                   <p className="text-sm font-bold text-white group-hover:text-primary transition-colors line-clamp-2 pr-4">{contactInfo.address}</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 lg:col-start-7 lg:pl-8">
            <h3 className="font-heading font-bold text-white mb-8 uppercase tracking-widest text-sm">Company</h3>
            <ul className="space-y-5">
              {data.navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white hover:pl-3 transition-all duration-300 flex items-center text-sm font-medium"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3 lg:col-start-10">
            <h3 className="font-heading font-bold text-white mb-8 uppercase tracking-widest text-sm">Legal</h3>
            <ul className="space-y-5">
              {data.footer.quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-slate-400 hover:text-white hover:pl-3 transition-all duration-300 flex items-center text-sm font-medium"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} {contactInfo.companyNameShort || 'Agency'}. All rights reserved.
          </p>

          <div className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
            {[
              { name: "Visa", image: "visa.svg" },
              { name: "Mastercard", image: "mastercard.svg" },
            ].map((card) => (
              <img key={card.name} src={`/${card.image}`} alt={card.name} className="h-6 w-auto bg-white rounded-sm px-1 py-0.5" />
            ))}
          </div>

          <div className="flex items-center gap-6 md:gap-8">
            <Link to="/privacy-policy" className="text-sm text-slate-500 hover:text-white transition-colors font-medium">Privacy</Link>
            <Link to="/terms-conditions" className="text-sm text-slate-500 hover:text-white transition-colors font-medium">Terms</Link>
            <Link to="/cookie-policy" className="text-sm text-slate-500 hover:text-white transition-colors font-medium">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
