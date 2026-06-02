import { useState } from 'react';
import { staticGallery, GalleryItem } from '../types';
import { Image, Filter, Eye, ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Seminar' | 'Workshop' | 'Competition' | 'Gathering'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Seminar', 'Workshop', 'Competition', 'Gathering'];

  const filteredItems = staticGallery.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const openLightbox = (item: GalleryItem) => {
    // Find index in the filtered list
    const index = filteredItems.findIndex((fi) => fi.id === item.id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const showNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const showPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section
      id="gallery"
      className="py-24 bg-transparent border-t border-slate-100/30 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 rounded-full text-xs font-bold uppercase tracking-wider border border-teal-200/50 dark:border-teal-900/30">
            <Image size={14} className="text-teal-600 dark:text-teal-400" />
            <span>Dokumentasi Kegiatan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Galeri Kilasan Moment{' '}
            <span className="bg-gradient-to-r from-teal-600 to-indigo-650 dark:from-teal-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Terbaik PSO Campus
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-semibold max-w-lg mx-auto">
            Abadikan serunya kebersamaan, momentum penyerahan medali, serta atmosfer pelatihan intensif yang penuh semangat kekeluargaan.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex justify-center items-center gap-3 mb-10 flex-wrap" id="gallery-category-panel">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-405 dark:text-slate-500 mr-2 uppercase">
            <Filter size={14} />
            <span>Kategori:</span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat as any);
                  setLightboxIndex(null); // Close lightbox just in case
                }}
                className={`px-4.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-teal-600 text-white border-2 border-teal-500 shadow-md shadow-teal-500/10'
                    : 'glass text-slate-500 dark:text-slate-400 hover:bg-slate-100/30 dark:hover:bg-slate-900/30'
                }`}
                id={`gallery-tab-${cat}`}
              >
                {cat === 'All' ? 'Semua Dokumentasi' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" id="gallery-photo-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="glass-card group aspect-[4/3] rounded-[2.2rem] overflow-hidden relative cursor-pointer hover:shadow-xl transition-all duration-350 hover:-translate-y-1.5"
              id={`gallery-tile-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {/* Colored dark overlays with modern glass cards */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
              
              {/* Overlay Eye Hover icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20 scale-90 group-hover:scale-100 transition-transform">
                  <Eye size={20} />
                </div>
              </div>

              {/* Title and date caption bottom left */}
              <div className="absolute bottom-4 left-4 right-4 text-left z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[9px] font-black uppercase text-teal-400 tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-white leading-tight mt-0.5 truncate">
                  {item.title}
                </h3>
                <p className="text-[10px] text-slate-400 font-bold mt-1">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal Slider Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            {/* Slider Content */}
            <div className="relative w-full max-w-4xl aspect-video md:aspect-[16/10] bg-transparent rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col justify-between">
              
              {/* Outer image layer */}
              <div className="relative flex-1 flex items-center justify-center p-2">
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="w-full h-full object-contain max-h-[72vh] rounded-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Left/Right Navigation buttons inside lightbox */}
                <button
                  onClick={showPrev}
                  className="absolute left-4 p-3 bg-black/40 hover:bg-black/85 text-white rounded-full transition-colors border border-white/10 cursor-pointer shadow-lg hidden sm:block"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={showNext}
                  className="absolute right-4 p-3 bg-black/40 hover:bg-black/85 text-white rounded-full transition-colors border border-white/10 cursor-pointer shadow-lg hidden sm:block"
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Top Banner Control Panel inside lightbox */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-left z-10">
                <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                  <span className="text-[9px] font-black uppercase text-teal-400 tracking-wider">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    {filteredItems[lightboxIndex].title}
                  </h4>
                </div>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full border border-white/10 transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Mobile pagination labels in bottom */}
              <div className="py-2.5 text-center text-slate-500 font-mono text-[10px] uppercase font-bold">
                Slide {lightboxIndex + 1} dari {filteredItems.length}
              </div>

            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
