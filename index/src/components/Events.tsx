import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Award, User, ChevronRight, Check } from 'lucide-react';
import { staticEvents, calendarActivities, ActivityDate } from '../types';
import { motion } from 'motion/react';

export default function Events() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityDate | null>(
    calendarActivities[3] // Default selection: June 25th NSC
  );

  // Countdown State
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const nextEvent = staticEvents[0]; // National Speech Championship

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(nextEvent.countdownDate) - +new Date();
      let remaining = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        remaining = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      setTimeLeft(remaining);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [nextEvent.countdownDate]);

  // June 2026 Calendar grid configuration
  // June 1st, 2026 is a Monday. Total days is 30.
  // Grid layout offsets: June starts on day index 1 (Monday). Row has 7 cells.
  const daysInJune = 30;
  const startOffset = 0; // Monday start has 0 offset cell for a Mon-Sun calendar layout
  const gridCells = Array.from({ length: daysInJune }, (_, i) => i + 1);

  const getDayActivities = (day: number): ActivityDate[] => {
    const dateStr = `2026-06-${day.toString().padStart(2, '0')}`;
    return calendarActivities.filter((act) => act.date === dateStr);
  };

  const handleDayClick = (dayStr: string) => {
    const matchingAct = calendarActivities.find((act) => act.date === dayStr);
    if (matchingAct) {
      setSelectedActivity(matchingAct);
    }
  };

  return (
    <section
      id="events"
      className="py-24 bg-transparent border-t border-slate-100/30 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider">
            <CalendarIcon size={14} />
            <span>Manajemen Kegiatan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Agenda Akbar &{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Hitung Mundur Acara
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-semibold max-w-lg mx-auto">
            Pantau rincian jadwal seminar komunikator, kompetisi persidangan, serta lokakarya internal bulanan kami.
          </p>
        </div>

        {/* Countdown Ticker Card */}
        <div className="mb-20 glass-card p-6 sm:p-10 rounded-[2.5rem] text-slate-900 dark:text-white relative overflow-hidden">
          {/* Ambient subtle spotlight mesh inside countdown */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 dark:bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
              <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider">
                Event Akbar Mendatang
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black leading-tight text-slate-900 dark:text-white">
                {nextEvent.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold max-w-lg">
                {nextEvent.description}
              </p>
              
              <div className="space-y-2 pt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <User size={16} className="text-blue-600 dark:text-blue-400" />
                  <span className="font-bold">{nextEvent.speaker}</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <MapPin size={16} className="text-blue-600 dark:text-blue-400" />
                  <span className="font-semibold">{nextEvent.location}</span>
                </div>
              </div>
            </div>

            {/* Countdown Numbers Grid */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center gap-4">
              <p className="text-xs text-blue-400 font-extrabold uppercase tracking-widest text-center">
                Masa Pendaftaran Ditutup Dalam:
              </p>
              <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-[400px]">
                {[
                  { value: timeLeft.days, label: 'Hari' },
                  { value: timeLeft.hours, label: 'Jam' },
                  { value: timeLeft.minutes, label: 'Menit' },
                  { value: timeLeft.seconds, label: 'Detik' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center p-3 sm:p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10"
                  >
                    <span className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight">
                      {item.value.toString().padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase mt-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 font-bold mt-2 text-center">
                *Tatap Muka & Siaran Zoom Terbatas untuk 500 Peserta Luar.
              </p>
            </div>

          </div>
        </div>

        {/* Calendar and Details Side-By-Side Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Interactive June 2026 Monthly Calendar Layout */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarIcon size={18} className="text-blue-600 dark:text-blue-400" />
                <span>Kalender Akademis PSO - Juni 2026</span>
              </h4>
              <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase">
                Hari Kerja Aktif
              </span>
            </div>

            <div className="glass-card p-5 rounded-[2.2rem]">
              {/* Day header */}
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 dark:text-slate-500 mb-4">
                {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((dayHead) => (
                  <div key={dayHead} className="py-1">
                    {dayHead}
                  </div>
                ))}
              </div>

              {/* Grid of days */}
              <div className="grid grid-cols-7 gap-2 text-center">
                {gridCells.map((day) => {
                  const dateStr = `2026-06-${day.toString().padStart(2, '0')}`;
                  const acts = getDayActivities(day);
                  const isMarked = acts.length > 0;
                  const isSelected = selectedActivity?.date === dateStr;

                  // Define marking colors
                  let markerBg = 'bg-blue-600';
                  if (acts[0]?.category === 'competition') markerBg = 'bg-yellow-500';
                  if (acts[0]?.category === 'meeting') markerBg = 'bg-indigo-500';
                  if (acts[0]?.category === 'social') markerBg = 'bg-emerald-500';

                  return (
                    <button
                      key={day}
                      onClick={() => handleDayClick(dateStr)}
                      className={`relative aspect-square rounded-xl text-xs font-extrabold flex flex-col items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : isMarked
                          ? 'bg-blue-100/50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 hover:bg-blue-200/50 dark:hover:bg-blue-900/30'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80/40'
                      }`}
                      id={`calendar-day-${day}`}
                    >
                      <span>{day}</span>
                      {isMarked && !isSelected && (
                        <span className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${markerBg}`} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend filters */}
              <div className="mt-5 pt-4 border-t border-slate-200/50 dark:border-slate-850/50 flex flex-wrap gap-4 justify-start text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  <span>Pelatihan Vokal</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span>Kompetisi Orasi</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  <span>Rapat Internal</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>Sosial / Gathering</span>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Panel Details */}
          <div className="lg:col-span-5 h-full">
            <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
              Agenda Detail Kegiatan
            </h4>

            {selectedActivity ? (
              <div className="p-6 glass-card rounded-[2.2rem] space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white ${
                    selectedActivity.category === 'competition' ? 'bg-yellow-500' :
                    selectedActivity.category === 'meeting' ? 'bg-indigo-650' :
                    selectedActivity.category === 'social' ? 'bg-emerald-600' : 'bg-blue-600'
                  }`}>
                    {selectedActivity.category}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">
                    {selectedActivity.date}
                  </span>
                </div>

                <h5 className="text-base font-black text-slate-910 dark:text-white leading-snug">
                  {selectedActivity.title}
                </h5>

                <div className="space-y-2 pt-2 border-t border-slate-200/40 dark:border-slate-850/40 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>Waktu: 15.30 - 18.00 WIB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>Lokasi: Ruang Teater Perpustakaan Pusat</span>
                  </div>
                </div>

                <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl border border-blue-100/50 dark:border-blue-900/30">
                  <p className="text-[11px] text-blue-800 dark:text-blue-300 font-semibold leading-relaxed">
                    Sesi wajib untuk seluruh anggota. Agenda meliputi lokakarya vokal intonasi serta evaluasi draf pidato mingguan. Sediakan alat tulis & pendengar bersiap!
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-slate-50/50 dark:bg-slate-900/10 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                <p className="text-xs text-slate-400">Pilih salah satu tanggal bertanda marker untuk membuka detail aktivitas.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
