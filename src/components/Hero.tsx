import { motion } from "motion/react";
import { Phone, CalendarRange, Check, MapPin, Award, Star } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_background_1782297347792.jpg"
          alt="Modern living room with smooth plastered walls"
          className="h-full w-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blend and enhance text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex flex-col lg:flex-row items-center gap-12">
        {/* Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left space-y-6 max-w-3xl"
        >
          {/* Trust badges */}
          <motion.div variants={itemVariants} className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 border border-blue-500/30 px-3 py-1 text-xs font-bold text-blue-400">
              <Star className="h-3.5 w-3.5 fill-current text-blue-400" />
              <span>5.0 Star Rated Locally</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/85 border border-slate-700/50 px-3 py-1 text-xs font-bold text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0" />
              <span>Walsall & Brownhills</span>
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none"
          >
            Reliable, Affordable <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400">
              Plastering Done Right.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-300 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Looking for a flawless, glass-smooth finish on your walls or ceilings? RS Plastering delivers clean, tidy, and perfectionist work with honest pricing. No job is too small.
          </motion.p>

          {/* Core USP highlights */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left max-w-xl mx-auto lg:mx-0"
          >
            {[
              "Glass-Smooth Finish",
              "100% Clean & Spotless",
              "Fair, Transparent Rates"
            ].map((usp, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-300 bg-slate-900/40 border border-slate-800/50 rounded-xl p-3">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
                <span className="text-xs font-bold tracking-tight">{usp}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <button
              id="hero-quote-btn"
              onClick={onOpenQuote}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer text-base"
            >
              <CalendarRange className="h-5 w-5" />
              <span>Get a Free Quote</span>
            </button>
            <a
              id="hero-phone-btn"
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-800 text-white font-bold py-4 px-8 hover:bg-slate-800/80 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-base shadow-md"
            >
              <Phone className="h-5 w-5 text-blue-400" />
              <span>Call Rhys: {BUSINESS_INFO.phoneFormatted}</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Interactive badge/Trust box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full lg:w-96 shrink-0 relative"
        >
          {/* Decorative glowing backdrops */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20 blur-xl animate-pulse" />

          <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800/80 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4 border-b border-slate-800/60 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-white font-bold leading-tight">Rhys</h3>
                <p className="text-xs text-blue-400 font-semibold uppercase tracking-wider">Independent Plasterer</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
              &ldquo;I'm a local plasterer who values perfection above all else. Every wall, every ceiling receives my absolute best. When I leave, your room is immaculate.&rdquo;
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 border-b border-slate-800/40 pb-2">
                <span>Coverage Area</span>
                <span className="text-white font-bold">Walsall, Brownhills & Surrounding</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 border-b border-slate-800/40 pb-2">
                <span>Response Time</span>
                <span className="text-emerald-400 font-bold">Under 2 Hours</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                <span>Pricing</span>
                <span className="text-emerald-400 font-bold">Fair & Transparent</span>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="flex items-center gap-1 bg-blue-500/10 rounded-full px-4 py-1.5 border border-blue-500/20 text-blue-400 font-bold text-xs">
                <span>Built on Perfection</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
