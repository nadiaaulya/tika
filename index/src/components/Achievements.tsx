import { useState } from 'react';
import { staticAchievements, Achievement } from '../types';
import { Trophy, Star, Filter, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export default function Achievements() {
  const [selectedYear, setSelectedYear] = useState<number | 'All'>('All');

  const years: (number | 'All')[] = ['All', 2025, 2024];

  const filteredAchievements = staticAchievements.filter((ach) => {
    if (selectedYear === 'All') return true;
    return ach.year === selectedYear;
  });

  return (
    <section
      id="achievements"
      className="py-24 bg-transparent border-t border-slate-100/30 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-50 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-300 rounded-full text-xs font-bold uppercase tracking-wider border border-yellow-200/50 dark:border-yellow-900/30">
            <Trophy size={14} className="text-yellow-500" />
            <span>Rekam Jejak Emas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Lemari Kemenangan &{' '}
            <span className="bg-gradient-to-r from-yellow-600 via-amber-600 to-amber-700 dark:from-yellow-400 dark:via-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
              Prestasi Nasional
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed">
            Dedikasi tiada henti dalam mengharumkan nama almamater di panggung orasi bergengsi regional hingga kancah Asia Pasifik.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center items-center gap-3 mb-12 flex-wrap" id="achievement-filterpanel">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 dark:text-slate-500 mr-2 uppercase">
            <Filter size={14} />
            <span>Filter Tahun:</span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {years.map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-4.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedYear === yr
                    ? 'bg-yellow-500 hover:bg-yellow-600 text-white border-2 border-yellow-400 shadow-md shadow-yellow-500/10'
                    : 'glass text-slate-500 dark:text-slate-400 hover:bg-slate-100/30 dark:hover:bg-slate-900/30'
                }`}
                id={`achievement-yr-${yr}`}
              >
                {yr === 'All' ? 'Semua Tahun' : yr}
              </button>
            ))}
          </div>
        </div>

        {/* Achievement Cards Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredAchievements.map((ach) => (
            <div
              key={ach.id}
              className="glass-card p-5 rounded-[2.2rem] hover:shadow-2xl transition-all duration-300 relative overflow-hidden group flex flex-col md:flex-row gap-5 hover:-translate-y-1.5"
              id={`achievement-card-${ach.id}`}
            >
              {/* Achievement Trophy Highlight Badge */}
              <div className="absolute top-4 right-4 bg-yellow-400/10 dark:bg-yellow-400/5 p-2 rounded-xl text-yellow-650 dark:text-yellow-400 border border-yellow-400/20 z-10">
                <Star size={16} className="fill-current" />
              </div>

              {/* Poster/Illustrative Victory Image */}
              <div className="w-full md:w-2/5 aspect-video md:aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 shrink-0 relative">
                <img
                  src={ach.image}
                  alt={ach.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md rounded-md text-[9px] font-black uppercase text-white tracking-wider flex items-center gap-1">
                  <Calendar size={10} className="text-yellow-400" />
                  <span>Tahun {ach.year}</span>
                </span>
              </div>

              {/* Achievement Context */}
              <div className="flex-1 flex flex-col justify-between py-1 text-left">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider text-yellow-800 dark:text-yellow-400 bg-yellow-105 dark:bg-yellow-950/40 border border-yellow-250 dark:border-yellow-900/20">
                      Skala {ach.scale}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">
                      {ach.competition}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-905 dark:text-white leading-snug group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                    {ach.title}
                  </h3>
                  
                  <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-semibold">
                    {ach.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-850/50 mt-4 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-yellow-100 dark:bg-yellow-900/40 flex items-center justify-center text-yellow-600 dark:text-yellow-450 shrink-0">
                    <Trophy size={11} />
                  </div>
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    Peraih: <span className="font-extrabold text-slate-800 dark:text-slate-200">{ach.winner}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
