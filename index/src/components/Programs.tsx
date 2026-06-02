import { useState } from 'react';
import { staticPrograms, Program } from '../types';
import { Mic, Tv, Trophy, Radio, Users, Heart, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const iconMap: { [key: string]: any } = {
  Mic,
  Tv,
  Trophy,
  Radio,
  Users,
  Heart
};

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  return (
    <section
      id="programs"
      className="py-24 bg-transparent transition-colors duration-300 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 rounded-full text-xs font-bold uppercase tracking-wider">
            <Trophy size={14} />
            <span>Program Kerja Unggulan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Asah Skill Bersama{' '}
            <span className="bg-gradient-to-r from-blue-700 to-indigo-750 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Kurikulum Eksklusif
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Program kerja kami dirancang interaktif agar seluruh anggota dapat mempraktikkan teori secara real-time di panggung komparatif.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {staticPrograms.map((program) => {
            const IconComponent = iconMap[program.iconName] || Mic;
            return (
              <div
                key={program.id}
                className="glass-card rounded-[2.2rem] overflow-hidden group transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
                id={`program-card-${program.id}`}
              >
                <div>
                  {/* Card Banner Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                    
                    {/* Absolute Floating Icon Badge */}
                    <div className="absolute bottom-4 left-4 p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white border border-white/20">
                      <IconComponent size={20} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>

                {/* Card Button Footer */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-blue-600 hover:text-white dark:bg-slate-800/80 dark:hover:bg-blue-500 rounded-xl transition-all"
                    id={`btn-detail-program-${program.id}`}
                  >
                    <span>Detail Silabus Pelatihan</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Program details modal panel */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-card rounded-[2.2rem] overflow-hidden shadow-2xl z-10 p-6 sm:p-8"
              id="program-detail-modal"
            >
              {/* Image banner details header */}
              <div className="relative h-44 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 overflow-hidden">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-6 text-left">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Detail Silabus</span>
                  <h4 className="text-lg sm:text-xl font-bold text-white leading-tight">{selectedProgram.title}</h4>
                </div>
              </div>

              {/* Close Button absolute inside header */}
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full transition-colors border border-white/10"
                aria-label="Tutup modal"
              >
                <XComp size={16} />
              </button>

              <div className="space-y-4 text-left">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
                  {selectedProgram.description}
                </p>

                <div className="space-y-3 pt-2">
                  <h5 className="text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    Materi Pokok Yang Dipelajari:
                  </h5>
                  <div className="space-y-2.5">
                    {selectedProgram.details.map((point, i) => (
                      <div key={i} className="flex gap-2.5 items-start">
                        <div className="p-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mt-0.5">
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-semibold">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="w-full py-3 px-4 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-xl shadow-md transition-all uppercase tracking-wider"
                  >
                    Tutup & Kembali
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Modal closing button helper
function XComp({ size }: { size: number }) {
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
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
