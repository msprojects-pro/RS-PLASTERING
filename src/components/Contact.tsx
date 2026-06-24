import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, Send, CheckCircle2, Check, Sparkles } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "../data";
import { QuoteRequest } from "../types";

export default function Contact() {
  const [formData, setFormData] = useState<QuoteRequest>({
    name: "",
    phone: "",
    email: "",
    service: "",
    location: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      console.log("🏆 CONTACT FORM SUBMITTED:", formData);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      location: "",
      message: ""
    });
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative backgrounds */}
      <div className="absolute top-1/2 left-0 h-[600px] w-[600px] rounded-full bg-blue-100/20 blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full py-1 px-3">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Get in Touch</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Let's Talk About Your Project
          </h2>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            Ready to start or have some questions? Drop Rhys a line or submit the form for a fast, free, no-obligation quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Details & Map Placeholder */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact Details Cards */}
            <div className="rounded-2xl bg-white border border-slate-100 p-8 shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Contact Details</h3>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="group flex items-start gap-4 p-3 rounded-xl hover:bg-blue-50/50 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Call Rhys Directly</span>
                    <span className="text-base font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {BUSINESS_INFO.phoneFormatted}
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="group flex items-start gap-4 p-3 rounded-xl hover:bg-blue-50/50 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Email Us</span>
                    <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate block">
                      {BUSINESS_INFO.email}
                    </span>
                  </div>
                </a>

                {/* Areas covered header */}
                <div className="flex items-start gap-4 p-3 rounded-xl">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Service Areas</span>
                    <span className="text-sm font-bold text-slate-900 leading-relaxed">
                      Walsall, Brownhills, and surrounding communities.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Areas Tag Cloud */}
            <div className="rounded-2xl bg-white border border-slate-100 p-8 shadow-xl space-y-4">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Areas We Cover</h4>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_INFO.areasCovered.map((area, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600"
                  >
                    <Check className="h-3 w-3 text-blue-600 shrink-0" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-100 p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Request Your Free No-Obligation Quote</h3>
            <p className="text-xs text-slate-500 mb-6">
              Complete the quick fields below and Rhys will review your details today.
            </p>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <form id="contact-inline-form" onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="07123 456789"
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-location" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Location / Postcode *
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        name="location"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Walsall (WS3)"
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Required Service *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                    >
                      <option value="">-- Select a Service --</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other">Other / Repairs</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tell us about the job (Walls/Ceilings, sizes, rough description) *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="e.g. Need kitchen ceiling boarded and skimmed after leak. Old plaster removed."
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 shadow-lg shadow-blue-600/15 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" />
                        <span>Submit Quote Request</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                >
                  <div className="rounded-full bg-emerald-50 p-4 text-emerald-500 ring-8 ring-emerald-500/10">
                    <CheckCircle2 className="h-14 w-14 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800">Success! Quote Request Sent</h4>
                    <p className="text-sm text-slate-500 max-w-sm mt-2">
                      Thanks, <strong>{formData.name}</strong>. Rhys has received your request and will call you back within 2 hours or drop you an email.
                    </p>
                  </div>
                  <button
                    id="contact-form-success-reset"
                    onClick={handleReset}
                    className="rounded-xl border border-slate-200 px-6 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
