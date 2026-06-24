import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Phone, CheckCircle2, Send, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "../data";
import { QuoteRequest } from "../types";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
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
      console.log("🏆 FREE QUOTE REQUEST SUBMITTED:", formData);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      location: "",
      message: ""
    });
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            id="quote-modal-container"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="bg-blue-600 px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-sans text-xl font-bold tracking-tight">Request a Free Quote</h3>
                  <p className="mt-1 text-xs text-blue-100">
                    Reliable & honest service in Walsall, Brownhills & Surrounding Areas
                  </p>
                </div>
                <button
                  id="close-quote-modal-btn"
                  onClick={onClose}
                  className="rounded-full bg-blue-700/50 p-1.5 text-blue-100 hover:bg-blue-700 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6">
              {!isSuccess ? (
                <form id="quote-modal-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="modal-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="07123 456789"
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-location" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Location *
                      </label>
                      <input
                        id="modal-location"
                        type="text"
                        name="location"
                        required
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Brownhills"
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-service" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Required Service *
                    </label>
                    <select
                      id="modal-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all"
                    >
                      <option value="">-- Select a Service --</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other">Other / Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="modal-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Job Details (Rough size, requirements) *
                    </label>
                    <textarea
                      id="modal-message"
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe what you need plastering (e.g., ceiling in kitchen, skimming 3 walls, cover-up Artex...)"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Your details are safe and will only be used to discuss your plastering quote.</span>
                  </div>

                  <button
                    id="submit-quote-modal-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 shadow-lg hover:shadow-xl hover:shadow-blue-600/10 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Quote Request</span>
                      </>
                    )}
                  </button>

                  <div className="text-center">
                    <span className="text-xs text-slate-400">Or call Rhys directly at </span>
                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-0.5"
                    >
                      <Phone className="h-3 w-3 inline" /> {BUSINESS_INFO.phoneFormatted}
                    </a>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-8 text-center"
                >
                  <div className="rounded-full bg-emerald-50 p-3 text-emerald-500 mb-4 ring-8 ring-emerald-500/10">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Quote Request Received!</h4>
                  <p className="text-sm text-slate-600 max-w-sm mb-6">
                    Thanks for reaching out, <strong>{formData.name}</strong>. Rhys will review your job details and get back to you shortly via phone or email.
                  </p>
                  <button
                    id="success-quote-close-btn"
                    onClick={resetForm}
                    className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-2.5 shadow transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
