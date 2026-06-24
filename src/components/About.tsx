import { motion } from "motion/react";
import { CheckCircle2, ShieldAlert, Sparkles, HandHelping, Smile } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function About() {
  const whyChooseUsIcons = [
    Sparkles, // Clean & Tidy
    CheckCircle2, // Built on Perfection
    HandHelping, // Fair & Honest
    Smile // No Job Too Small
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Soft background accents */}
      <div className="absolute top-1/4 left-0 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-indigo-100/20 blur-3xl translate-x-1/2 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Design accents */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-blue-600 rounded-tl-xl opacity-30" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-blue-600 rounded-br-xl opacity-30" />
            
            {/* The photo frame */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-2">
              <img
                src="/images/plastering_work_1782297376230.jpg"
                alt="Rhys at work applying a flat smooth finish with a trowel"
                className="w-full h-auto object-cover rounded-xl aspect-[4/3] sm:aspect-auto"
                referrerPolicy="no-referrer"
              />
              {/* Badge Overlay */}
              <div className="absolute bottom-6 right-6 bg-blue-600 text-white rounded-xl py-3 px-5 shadow-lg flex items-center gap-3">
                <span className="text-3xl font-extrabold tracking-tight">2+</span>
                <div className="flex flex-col leading-none">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">Years of</span>
                  <span className="text-xs font-bold uppercase tracking-widest">Perfection</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full py-1 px-3">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Meet the Plasterer</span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                About Rhys &amp; RS Plastering
              </h2>
              <p className="text-base text-slate-600 leading-relaxed font-medium">
                {BUSINESS_INFO.aboutText}
              </p>
            </motion.div>

            {/* Why Choose Us Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BUSINESS_INFO.whyChooseUs.map((item, idx) => {
                const IconComponent = whyChooseUsIcons[idx] || CheckCircle2;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Local Guarantee Callout */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="p-5 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-900">Local Walsall &amp; Brownhills Guarantee</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  As an independent, local plasterer, my reputation means everything to me. I handle your project from start to finish. If any issue arises, I'll return immediately to fix it.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
