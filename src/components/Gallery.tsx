import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_ITEMS } from "../data";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);

  const categories = ["All", "Skimming", "Ceilings", "Boarding", "Garden Rooms"];

  const filteredItems = activeFilter === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category.toLowerCase().includes(activeFilter.toLowerCase()) || activeFilter.toLowerCase().includes(item.category.toLowerCase()));

  const openLightbox = (id: string) => {
    const index = GALLERY_ITEMS.findIndex(item => item.id === id);
    if (index !== -1) {
      setSelectedImageIdx(index);
    }
  };

  const closeLightbox = () => {
    setSelectedImageIdx(null);
  };

  const nextImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-slate-50 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full py-1 px-3">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Our Showcase</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Latest Completed Projects
          </h2>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            Browse through some of our local plastering, boarding, and renovation jobs in Walsall, Brownhills, and the surrounding areas.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`rounded-full px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
                activeFilter === category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                {/* Photo frame */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glass overlay on hover */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                    <div className="h-10 w-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Info Footer */}
                <div className="p-5 flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 leading-tight">
                      {item.title}
                    </h3>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox */}
        <AnimatePresence>
          {selectedImageIdx !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
              />

              {/* Lightbox container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-4xl w-full flex flex-col items-center"
              >
                {/* Top Actions */}
                <div className="absolute top-[-50px] right-0 flex items-center gap-3 text-white z-10">
                  <span className="text-xs font-semibold text-slate-400">
                    {selectedImageIdx + 1} / {GALLERY_ITEMS.length}
                  </span>
                  <button
                    onClick={closeLightbox}
                    className="rounded-full bg-white/10 p-2 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Left/Right controls */}
                <button
                  onClick={prevImage}
                  className="absolute left-[-20px] md:left-[-60px] top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 hover:bg-white/30 text-white transition-all cursor-pointer z-10"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-[-20px] md:right-[-60px] top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 hover:bg-white/30 text-white transition-all cursor-pointer z-10"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Active Image */}
                <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl max-h-[70vh] flex items-center justify-center">
                  <img
                    src={GALLERY_ITEMS[selectedImageIdx].imageUrl}
                    alt={GALLERY_ITEMS[selectedImageIdx].title}
                    className="max-w-full max-h-[70vh] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Description under picture */}
                <div className="mt-4 text-center text-white space-y-1">
                  <h3 className="text-base font-bold">
                    {GALLERY_ITEMS[selectedImageIdx].title}
                  </h3>
                  <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">
                    {GALLERY_ITEMS[selectedImageIdx].category}
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
