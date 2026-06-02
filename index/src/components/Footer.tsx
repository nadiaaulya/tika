import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Instagram, Youtube, ChevronDown, ChevronUp, Star, ArrowUp, Send, Heart, Sparkles } from 'lucide-react';
import { staticFAQs, staticTestimonials } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  scrollToSection: (id: string) => void;
}

export default function Footer({ scrollToSection }: FooterProps) {
  // FAQ toggles
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);

  // Testimonial slide indices
  const [activeTestiIdx, setActiveTestiIdx] = useState(0);

  // Scroll to top states
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFAQToggle = (idx: number) => {
    setOpenFAQIndex(openFAQIndex === idx ? null : idx);
  };

  const nextTesti = () => {
    setActiveTestiIdx((prev) => (prev + 1) % staticTestimonials.length);
  };

  const prevTesti = () => {
    setActiveTestiIdx((prev) => (prev - 1 + staticTestimonials.length) % staticTestimonials.length);
  };

  return (
    <footer
      id="contact"
      className="bg-transparent backdrop-blur-md text-slate-400 pt-20 pb-10 border-t border-slate-100/30 dark:border-slate-850/20 relative z-10 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Testimonials Slider Sub-Section */}
        <div className="border-b border-slate-800 pb-16">
          <div className="text-center max-w-2xl mx-auto mb-10 text-left">
            <span className="text-[10px] uppercase font-black text-blue-400 tracking-widest flex items-center justify-center gap-1">
              <Sparkles size={12} />
              <span>Suara Alumni & Anggota</span>
            </span>
            <h3 className="text-2xl font-black text-white mt-1">Testimoni Nyata Kakak Tingkat</h3>
          </div>

          <div className="relative max-w-4xl mx-auto" id="testimonial-slider-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestiIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="glass-card p-6 sm:p-10 rounded-[2.2rem] relative shadow-inner text-left sm:flex gap-8 items-center"
              >
                {/* Testimonial avatar photo */}
                <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto sm:mx-0 rounded-3xl overflow-hidden cursor-pointer relative shrink-0 border-2 border-slate-800/60 mb-4 sm:mb-0">
                  <img
                    src={staticTestimonials[activeTestiIdx].image}
                    alt={staticTestimonials[activeTestiIdx].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Testimonial texts */}
                <div className="space-y-3 flex-1">
                  <div className="flex gap-0.5 text-yellow-400 justify-center sm:justify-start">
                    {Array.from({ length: staticTestimonials[activeTestiIdx].rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 font-semibold leading-relaxed italic">
                    "{staticTestimonials[activeTestiIdx].text}"
                  </p>

                  <div className="pt-2 text-center sm:text-left">
                    <h4 className="text-sm font-black text-white">{staticTestimonials[activeTestiIdx].name}</h4>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{staticTestimonials[activeTestiIdx].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination custom slide arrow triggers */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={prevTesti}
                className="p-2 rounded-xl bg-slate-950/80 hover:bg-slate-800 text-white border border-slate-800 cursor-pointer shadow-md"
                aria-label="Testimoni Sebelumnya"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-[10px] font-bold font-mono text-slate-505">
                {activeTestiIdx + 1} dari {staticTestimonials.length}
              </span>
              <button
                onClick={nextTesti}
                className="p-2 rounded-xl bg-slate-950/80 hover:bg-slate-800 text-white border border-slate-800 cursor-pointer shadow-md"
                aria-label="Testimoni Selanjutnya"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* FAQs Accordion Sub-Section */}
        <div className="border-b border-slate-800 pb-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Pertanyaan Terpopuler</span>
            <h3 className="text-2xl font-black text-white mt-1">FAQ Keanggotaan PSO</h3>
          </div>

          <div className="max-w-3xl mx-auto space-y-4" id="faq-accordion-container">
            {staticFAQs.map((faq, idx) => {
              const isOpen = openFAQIndex === idx;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => handleFAQToggle(idx)}
                    className="w-full p-5 text-left text-sm font-bold flex items-center justify-between text-white hover:bg-slate-950/60 transition-colors"
                    id={`faq-accordion-trigger-${idx}`}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={16} className="text-blue-400" /> : <ChevronDown size={16} />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 text-xs sm:text-sm text-slate-400 border-t border-slate-950/40 leading-relaxed font-semibold">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contacts & Secretariat Placement & Interactive Iframe Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          
          {/* Contacts info col */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span>Hubungi Hub Komunikasi</span>
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
              Miliki pertanyaan mendalam tentang program delegasi, MC korporasi, atau orasi ilmiah rektorat? Jangan ragu mengetuk hub kontak divisi kesekretariatan.
            </p>

            <div className="space-y-4 text-xs sm:text-sm font-semibold">
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500">Gedung Sekretariat Bersama</h4>
                  <p className="text-slate-350 leading-snug mt-0.5">Gedung PKM (Pusat Kegiatan Mahasiswa) Lt. 2 Kampus Utama Universitas Nasional</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Mail size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500">E-mail Organisasi</h4>
                  <p className="text-slate-350 leading-snug mt-0.5 hover:underline cursor-pointer">pso@student.university.ac.id</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Phone size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-500">Fast Response WhatsApp</h4>
                  <p className="text-slate-350 leading-snug mt-0.5 hover:underline cursor-pointer">+62 821-2345-6789 (Humas Inti)</p>
                </div>
              </div>
            </div>

            {/* Social Media icons handles */}
            <div className="space-y-2 pt-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-505">Ikuti Linimasa Sosial Media</h4>
              <div className="flex gap-3" id="footer-social-panel">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 glass hover:bg-pink-150/20 dark:hover:bg-pink-900/30 text-slate-400 hover:text-pink-500 rounded-2xl transition-all"
                  aria-label="Public Speaking Organization Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 glass hover:bg-red-150/20 dark:hover:bg-red-900/30 text-slate-400 hover:text-red-500 rounded-2xl transition-all"
                  aria-label="Public Speaking Organization YouTube"
                >
                  <Youtube size={16} />
                </a>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 glass hover:bg-emerald-150/20 dark:hover:bg-emerald-900/30 text-slate-400 hover:text-emerald-500 rounded-2xl transition-all"
                  aria-label="WhatsApp Hub Chat"
                >
                  <Phone size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Map Location Interactive Iframe */}
          <div className="lg:col-span-7 w-full">
            <h3 className="text-lg font-black text-white flex items-center gap-2 mb-6 text-left">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span>Lokasi Kantor Rektorat & PKM</span>
            </h3>

            <div className="w-full aspect-[16/9] rounded-[2.2rem] overflow-hidden border-2 border-slate-800/80 shadow-2xl relative bg-slate-950/40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.59216391485!2d103.819836!3d1.352083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da117c91724538%3A0x3c7c6eb2fb20f9c2!2sSingapore%20Botanic%20Gardens!5e0!3m2!1sen!2sid!4v1780385960000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Sekretariat PSO"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-semibold gap-4 text-center">
          <p className="text-slate-550 leading-relaxed">
            &copy; {new Date().getFullYear()} Public Speaking Organization Campus. Seluruh Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex gap-4 items-center">
            <button onClick={() => scrollToSection('about')} className="hover:text-blue-400">Tentang</button>
            <span>•</span>
            <button onClick={() => scrollToSection('programs')} className="hover:text-blue-400">Silabus</button>
            <span>•</span>
            <button onClick={() => scrollToSection('register')} className="hover:text-blue-400">Daftar Anggota</button>
          </div>
        </div>

      </div>

      {/* Floating Back To Top Buttons with fade toggles */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-45 p-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/25 transition-transform hover:-translate-y-1"
            id="back-to-top-floating"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

// Side helper navigations inside slider component
function ChevronLeft({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  );
}

function ChevronRight({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );
}
