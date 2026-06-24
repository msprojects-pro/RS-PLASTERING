import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, CalendarRange } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface NavbarProps {
  onOpenQuote: () => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" }
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              id="navbar-logo"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex items-center gap-2"
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 group-hover:bg-blue-700 transition-colors">
                {/* Trowel representation using SVGs */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="m14 2-3 3" />
                  <path d="m11 5-9 9a2 2 0 0 0 0 3l3 3a2 2 0 0 0 3 0l9-9z" />
                  <path d="m16 8 6 6-3 3-6-6z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className={`font-sans text-lg font-extrabold tracking-tight transition-colors ${scrolled ? "text-slate-900" : "text-white"}`}>
                  RS Plastering
                </span>
                <span className={`text-[10px] font-semibold uppercase tracking-wider transition-colors ${scrolled ? "text-slate-500" : "text-slate-200"}`}>
                  Built on Perfection
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.href)}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 cursor-pointer ${
                    scrolled ? "text-slate-600" : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                id="navbar-phone-link"
                href={`tel:${BUSINESS_INFO.phone}`}
                className={`flex items-center gap-1.5 text-sm font-bold transition-colors ${
                  scrolled ? "text-blue-600 hover:text-blue-700" : "text-white hover:text-blue-200"
                }`}
              >
                <Phone className="h-4 w-4" />
                <span>{BUSINESS_INFO.phoneFormatted}</span>
              </a>
              <button
                id="navbar-quote-btn"
                onClick={onOpenQuote}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold shadow transition-all active:scale-[0.98] ${
                  scrolled
                    ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-600/10"
                    : "bg-white text-blue-700 hover:bg-slate-50 shadow-white/10"
                }`}
              >
                <CalendarRange className="h-3.5 w-3.5" />
                <span>Free Quote</span>
              </button>
            </div>

            {/* Mobile Actions Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  scrolled ? "bg-blue-50 text-blue-600" : "bg-white/10 text-white"
                }`}
                title="Call Now"
              >
                <Phone className="h-4 w-4" />
              </a>
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  scrolled ? "text-slate-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
                }`}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-30 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-6 pt-16">
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Navigation</span>
                  {navLinks.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => handleLinkClick(link.href)}
                      className="block text-left text-lg font-semibold text-slate-800 hover:text-blue-600 py-1"
                    >
                      {link.name}
                    </button>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-6 flex flex-col gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Contact</span>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="flex items-center gap-2.5 text-base font-bold text-slate-800 hover:text-blue-600"
                  >
                    <Phone className="h-5 w-5 text-blue-600" />
                    <span>{BUSINESS_INFO.phoneFormatted}</span>
                  </a>
                  <span className="text-xs text-slate-500">
                    Covering Walsall, Brownhills and surrounding areas.
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-100">
                <button
                  id="mobile-drawer-quote-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuote();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 shadow-lg"
                >
                  <CalendarRange className="h-4 w-4" />
                  <span>Request Free Quote</span>
                </button>
                <div className="text-center text-[10px] text-slate-400">
                  RS Plastering — Built on Perfection
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
