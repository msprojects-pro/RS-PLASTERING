import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { SERVICES } from "../data";

export default function Services() {
  // Map strings to Lucide components for strict safety
  const iconMap: Record<string, keyof typeof LucideIcons> = {
    Paintbrush: "Paintbrush",
    Layers: "Layers",
    EyeOff: "EyeOff",
    Home: "Home",
    Compass: "Compass",
    Wrench: "Wrench",
    Shield: "Shield",
    Grid: "Grid"
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
  };

  return (
    <section id="services" className="py-24 bg-white relative">
      {/* Visual top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-slate-100" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full py-1 px-3">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Expert Solutions</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Plastering &amp; Home Services
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
            Whether you need a single room freshened up or a full home transformation, we provide premium workmanship with immaculate clean-ups.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {SERVICES.map((service, idx) => {
            const iconName = iconMap[service.iconName] || "Check";
            const IconComponent = (LucideIcons[iconName] as any) || LucideIcons.Check;

            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group relative rounded-2xl bg-slate-50 border border-slate-100 p-6 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:shadow-blue-600/5 hover:border-blue-100 transition-all duration-300"
              >
                {/* Decorative corner indicator */}
                <div className="absolute top-0 right-0 h-16 w-16 overflow-hidden rounded-tr-2xl pointer-events-none">
                  <div className="absolute top-[-10px] right-[-10px] h-6 w-12 bg-blue-600 rotate-45 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>

                <div className="space-y-4">
                  {/* Icon Frame */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/10 group-hover:scale-110 group-hover:bg-blue-700 transition-all duration-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Arrow indicator */}
                <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-blue-600 opacity-80 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <LucideIcons.ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Small job guarantee card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center md:text-left max-w-2xl">
            <h3 className="text-xl font-bold tracking-tight">Have a custom or small job that needs doing?</h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              From patch-ups after leak repairs to skimming a single feature wall or boarding a loft hatch, we tackle small jobs with the exact same level of detail.
            </p>
          </div>
          <a
            href="#contact"
            className="rounded-xl bg-white hover:bg-slate-50 text-blue-600 font-bold px-6 py-3 shrink-0 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Ask About Custom Work
          </a>
        </motion.div>

      </div>
    </section>
  );
}
