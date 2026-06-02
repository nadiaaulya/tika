import { useState, useEffect } from 'react';
import { Sparkles, Play, Calendar, Bell, ArrowRight, Award, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  scrollToSection: (id: string) => void;
}

function Counter({ endValue, duration = 2000, suffix = '' }: { endValue: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [endValue, duration]);

  return <span className="font-bold font-mono text-3xl sm:text-4xl md:text-5xl text-blue-600 dark:text-blue-400">{count}{suffix}</span>;
}

export default function Hero({ scrollToSection }: HeroProps) {
  const [showNotification, setShowNotification] = useState(true);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-transparent transition-colors duration-300"
    >
      {/* Background radial soft lights to simulate 2026 glassmorphic trends */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[30rem] h-[30rem] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[35rem] h-[35rem] bg-blue-500/10 dark:bg-purple-500/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Grid pattern background support */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div id="hero-badge" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border border-blue-200/50 dark:border-blue-900/40 text-xs font-semibold shadow-inner mx-auto lg:mx-0">
              <Sparkles size={14} className="text-blue-600 dark:text-blue-400 animate-pulse" />
              <span>Organisasi Intra Kampus Tingkat Nasional</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <img
                  src="/src/assets/images/pso_logo_1780385969445.png"
                  alt="PSO Logo Logo"
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl object-cover shadow-lg border-2 border-white dark:border-slate-800"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                    PUBLIC SPEAKING
                  </h2>
                  <p className="text-base sm:text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                    ORGANIZATION
                  </p>
                </div>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                Speak with{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                  Confidence
                </span>
                ,<br />
                Inspire with{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-slate-900 dark:text-white">Impact</span>
                  <span className="absolute left-0 right-0 bottom-1 sm:bottom-2 h-2 sm:h-3 bg-blue-500/20 dark:bg-blue-400/20 -z-10 rounded-full" />
                </span>
              </h3>

              <p className="max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                Mencetak calon orator, public speaker, host, dan pemimpin masa depan dengan kemampuan retorika tinggi. Bergabung dan kuasai mahakarya seni berbicara!
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => scrollToSection('register')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/45 dark:hover:shadow-purple-500/40 transition-all transform hover:-translate-y-1"
                id="hero-cta-join"
              >
                <span>Gabung Sekarang</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => scrollToSection('programs')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900/60 hover:bg-slate-150 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all transform hover:-translate-y-1"
                id="hero-cta-events"
              >
                <div className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400">
                  <Play size={10} fill="currentColor" />
                </div>
                <span>Lihat Kegiatan</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/50">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="stats-counter-section">
                <div className="p-3 glass rounded-2xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Anggota</p>
                  <Counter endValue={350} suffix="+" />
                </div>
                <div className="p-3 glass rounded-2xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Event</p>
                  <Counter endValue={80} suffix="+" />
                </div>
                <div className="p-3 glass rounded-2xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Prestasi</p>
                  <Counter endValue={42} suffix="+" />
                </div>
                <div className="p-3 glass rounded-2xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Alumni</p>
                  <Counter endValue={150} suffix="+" />
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Content - Big Interactive Presentation Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[420px] aspect-[4/5] rounded-[2.5rem] bg-gradient-to-tr from-blue-650/40 via-purple-650/40 to-indigo-650/40 p-3 shadow-2xl shadow-blue-500/10">
              {/* Outer screen border */}
              <div className="w-full h-full rounded-[2.2rem] bg-white dark:bg-slate-900 border-4 border-slate-200/40 dark:border-slate-800/40 overflow-hidden relative group">
                
                {/* Foreground Speaker Illustration Photo */}
                <img
                  src="/src/assets/images/pso_hero_banner_1780385948963.png"
                  alt="PSO Active Hero Representation"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Dark banner overlay for visual contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Top dynamic badges inside the photo */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Live Session</span>
                  </span>
                  <span className="px-2.5 py-1 bg-blue-600 rounded-full text-[10px] font-black text-white uppercase tracking-wider shadow-sm">
                    PSO 2026
                  </span>
                </div>

                {/* Bottom glass banner card inside the photo */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/70 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-lg text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy size={14} className="text-yellow-400" />
                    <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">
                      Our Goal & Pride
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">"Melipatgandakan Kharisma, Menguasai Panggung!"</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Seni persuasi sejati lahir dari keberanian berbicara jujur dan terstruktur. Latihan intensif setiap minggu.
                  </p>
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-500 text-white p-3 rounded-2xl shadow-xl shadow-yellow-500/20 rotate-12 flex items-center justify-center animate-bounce-slow">
                <Award size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating latest event invitation popup in bottom right */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-45 max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-4 rounded-3xl shadow-2xl flex gap-3.5 items-start"
            id="hero-latest-event-popup"
          >
            <div className="p-2.5 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mt-0.5 shadow-inner">
              <Bell size={18} className="animate-swing" />
            </div>
            
            <div className="flex-1 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 tracking-wider uppercase">
                  Info Event Terkini
                </span>
                <button
                  onClick={() => setShowNotification(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-xs transition-colors p-1"
                  aria-label="Tutup notifikasi"
                >
                  <X size={14} />
                </button>
              </div>
              <h5 className="text-xs font-bold text-slate-900 dark:text-white mt-1 leading-snug">
                National Speech Championship 2026
              </h5>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                Pendaftaran kompetisi orasi rektorat dibuka! Menangkan Grand Prize.
              </p>
              
              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => {
                    scrollToSection('events');
                    setShowNotification(false);
                  }}
                  className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
                >
                  <span>Daftar / Detail</span>
                  <ArrowRight size={10} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Simple close helper SVG placeholder
function X({ size, className, ...props }: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
