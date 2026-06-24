import React from "react";
import { Phone, MapPin, Mail, Award, Clock } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand/About Col */}
          <div className="space-y-4">
            <a
              id="footer-logo"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4.5 w-4.5"
                >
                  <path d="m14 2-3 3" />
                  <path d="m11 5-9 9a2 2 0 0 0 0 3l3 3a2 2 0 0 0 3 0l9-9z" />
                  <path d="m16 8 6 6-3 3-6-6z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-base font-extrabold text-white tracking-tight leading-none">
                  RS Plastering
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-blue-400 leading-none mt-1">
                  Built on Perfection
                </span>
              </div>
            </a>
            <p className="text-xs text-slate-400 leading-relaxed pt-2">
              Clean, reliable and professional plastering services based in Walsall / Brownhills. Taking pride in delivering a flawless, glass-smooth finish on every single wall or ceiling.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80 w-fit">
              <Award className="h-4 w-4 text-blue-500 shrink-0" />
              <span className="font-semibold">Fully Certified &amp; Insured</span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest">Quick Navigation</h4>
            <ul className="space-y-2 text-xs font-semibold">
              {[
                { name: "Home", href: "#home" },
                { name: "About Rhys", href: "#about" },
                { name: "Our Services", href: "#services" },
                { name: "Recent Projects", href: "#gallery" },
                { name: "Client Reviews", href: "#testimonials" },
                { name: "Contact & Quote", href: "#contact" }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Availability */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest">Opening Hours</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="h-4 w-4 text-blue-500 shrink-0" />
                <span>Monday - Saturday: <strong>8:00 AM - 6:00 PM</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="h-4 w-4 text-slate-600 shrink-0" />
                <span>Sunday: <strong>Closed</strong></span>
              </div>
              <p className="text-[10px] text-slate-500">
                * Available for emergency patch repairs outside business hours on request.
              </p>
            </div>
          </div>

          {/* Service Territory details */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest">Local Base</h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
                <span>Based in <strong>Brownhills (Walsall)</strong>. Serving Aldridge, Lichfield, Cannock, Bloxwich, and surrounding areas.</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-blue-400 transition-colors font-bold text-white">
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-blue-400 transition-colors truncate block text-white font-medium">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium text-slate-500">
          <div>
            &copy; {currentYear} <strong>RS Plastering</strong>. All rights reserved. Built on Perfection.
          </div>
          <div className="flex items-center gap-4">
            <a href="#home" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-slate-400">
              Back to top
            </a>
            <span>&bull;</span>
            <span>Walsall &amp; Brownhills, United Kingdom</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
