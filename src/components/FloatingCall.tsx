import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function FloatingCall() {
  return (
    <a
      id="floating-call-btn"
      href={`tel:${BUSINESS_INFO.phone}`}
      className="fixed bottom-6 right-6 z-40 flex md:hidden h-14 w-14 items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg active:scale-95 transition-all duration-300 animate-bounce"
      aria-label="Call RS Plastering Now"
    >
      {/* Outer pulse effect */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 duration-1000 pointer-events-none" />
      <Phone className="h-6 w-6 relative z-10" />
    </a>
  );
}
