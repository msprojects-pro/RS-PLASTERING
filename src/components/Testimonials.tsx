import { motion } from "motion/react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full py-1 px-3">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Client Reviews</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Loved by Homeowners in Walsall &amp; Brownhills
          </h2>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            See what our local customers are saying about our clean, tidy plastering and prompt service.
          </p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="relative rounded-2xl bg-slate-50 border border-slate-100 p-8 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:shadow-blue-600/5 hover:border-blue-100 transition-all duration-300"
            >
              {/* Giant quote decorator */}
              <div className="absolute top-6 right-6 text-slate-200 pointer-events-none select-none">
                <Quote className="h-10 w-10 fill-current opacity-20" />
              </div>

              <div className="space-y-4">
                {/* Star rating */}
                <div className="flex items-center gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4.5 w-4.5 fill-current text-amber-400 stroke-amber-400"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>

              {/* Customer Profile Footer */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold text-sm uppercase">
                    {testimonial.name[0]}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">{testimonial.name}</span>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Verified Client ({testimonial.location})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 rounded-full px-2.5 py-1 border border-emerald-100 text-[10px] font-bold">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Job Completed</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to review aggregator badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-100 p-4">
            <span className="text-xs font-semibold text-slate-500">
              Are you a past customer? We value your feedback.
            </span>
            <a
              href="#contact"
              className="text-xs font-extrabold text-blue-600 hover:underline"
            >
              Leave a Review →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
