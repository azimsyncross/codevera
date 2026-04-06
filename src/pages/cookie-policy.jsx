import { Cookie, Mail, Phone, MapPin, Calendar, ShieldCheck } from "lucide-react";
import { useEffect } from "react";
import PageHeader from "../components/page-header";
import SectionLayout from "../components/section-layout";
import contactInfo from "../data/contactInfo";

export default function CookiePolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const meta = { lastUpdated: "April 2026" };
  const contact = {
    sectionTitle: "Contact Us About Cookies",
    intro: "If you have any questions about our use of cookies or other technologies, please contact us.",
    details: {
      email: contactInfo.email,
      phone: contactInfo.phone,
      address: contactInfo.address,
    }
  };

  const sections = [
    {
      id: 1,
      title: "What are cookies?",
      content: "Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.",
    },
    {
      id: 2,
      title: "How we use cookies",
      content: "We use cookies to understand how you interact with our website, to improve your experience, and to personalize the content and advertisements we show you. Specifically, we use cookies for:",
      list: [
        "Essential website operations and secure navigation",
        "Remembering your preferences and settings across sessions",
        "Analyzing site traffic, usage metrics, and user behavior",
        "Delivering targeted marketing and measuring conversion effectiveness"
      ]
    },
    {
      id: 3,
      title: "Types of cookies we use",
      content: "Our website uses both session and persistent cookies. Session cookies are temporary and are deleted when you close your browser. Persistent cookies remain on your device until they expire or until you proactively delete them.",
      list: [
        "Strictly Necessary Cookies: Essential for the website to function properly. Cannot be switched off.",
        "Performance Cookies: Collect anonymous data on how visitors use the site to improve performance.",
        "Functional Cookies: Allow the site to remember choices you make (like your language).",
        "Targeting Cookies: Used to deliver advertisements more relevant to you and your interests."
      ]
    },
    {
      id: 4,
      title: "Managing your cookie preferences",
      content: "You have the right to decide whether to accept or decline cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent banner presented to you when you first visit our site. Additionally, most web browsers allow some control of most cookies through the browser settings.",
    }
  ];

  return (
    <>
      <PageHeader title="Cookie Policy" breadcrumb="Legal" />

      <SectionLayout className="bg-slate-50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
          {/* Sidebar / Meta Info */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="lg:sticky lg:top-32 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div className="flex items-center gap-3 text-primary mb-6">
                  <div className="p-2 bg-primary/10 rounded-xl">
                    <Cookie size={24} />
                  </div>
                  <span className="font-heading font-bold text-lg text-slate-800">
                    Cookie Document
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 font-medium flex items-center gap-2">
                      <Calendar size={14} /> Last Updated
                    </span>
                    <span className="font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-md">
                      {meta.lastUpdated}
                    </span>
                  </div>
                </div>

                <div className="w-full h-px bg-slate-100 my-6"></div>

                <p className="text-sm text-slate-500 italic leading-relaxed font-medium">
                  Please read this policy carefully to understand our policies
                  and practices regarding your data via cookies.
                </p>
              </div>

              {/* Quick Contact Widget */}
              <div className="bg-slate-900 text-white rounded-3xl p-8 hidden lg:block shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[40px]"></div>
                <div className="relative z-10">
                  <h4 className="font-heading font-black text-xl mb-4">Have questions?</h4>
                  <p className="text-sm text-slate-300 mb-6 font-medium">
                    Our team is available to clarify any data points.
                  </p>
                  <a
                    href={`mailto:${contact.details.email}`}
                    className="text-sm font-bold text-white border-b border-primary hover:text-primary transition-colors pb-0.5 inline-block"
                  >
                    Contact Legal Team
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-headings:font-heading prose-headings:font-bold prose-p:text-slate-600 prose-p:font-medium prose-li:text-slate-600 prose-li:font-medium">
              {/* Loop through sections */}
              {sections.map((section) => (
                <div key={section.id} className="mb-16 last:mb-0 group">
                  <div className="flex items-baseline gap-4 mb-6">
                    <span className="text-sm font-black text-primary/40">
                      0{section.id}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-900 m-0">
                      {section.title}
                    </h2>
                  </div>

                  {section.content && (
                    <p className="text-lg leading-relaxed mb-6 text-slate-600">
                      {section.content}
                    </p>
                  )}

                  {/* Render List if exists */}
                  {section.list && (
                    <ul className="grid gap-3 mt-6">
                      {section.list.map((item, index) => (
                         <li
                          key={index}
                          className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-primary/20 transition-colors"
                        >
                          <span className="mt-2 w-2 h-2 bg-primary/80 rounded-full flex-shrink-0"></span>
                          <span className="leading-relaxed text-base font-medium text-slate-700">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Contact Section Specifics */}
              <div className="mt-20 p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-16 -mt-16"></div>

                <div className="relative z-10">
                  <h2 className="text-2xl font-heading font-black text-slate-900 mb-4">
                    {contact.sectionTitle}
                  </h2>
                  <p className="text-slate-500 font-medium mb-10 max-w-2xl">
                    {contact.intro}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="group">
                      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors border border-slate-100">
                        <Mail size={22} strokeWidth={2} />
                      </div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.details.email}`}
                        className="font-bold text-slate-800 hover:text-primary transition-colors block truncate"
                      >
                        {contact.details.email}
                      </a>
                    </div>

                    <div className="group">
                      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors border border-slate-100">
                        <Phone size={22} strokeWidth={2} />
                      </div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                        Phone
                      </p>
                      <a
                        href={`tel:${contact.details.phone}`}
                        className="font-bold text-slate-800 hover:text-primary transition-colors block"
                      >
                        {contact.details.phone}
                      </a>
                    </div>

                    <div className="group">
                      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors border border-slate-100">
                        <MapPin size={22} strokeWidth={2} />
                      </div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                        Office
                      </p>
                      <p className="font-bold text-slate-800 text-sm">
                        {contact.details.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
