import { useState } from 'react';
import { Target, Compass, Award, Shield, CheckCircle2, ChevronRight, Mic, Users, Sparkles, Handshake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function About() {
  const [activeTab, setActiveTab] = useState<'visi-misi' | 'sejarah' | 'tujuan'>('visi-misi');

  const coreValues = [
    {
      icon: Sparkles,
      title: 'Confidence',
      description: 'Membangun keberanian mental terdalam dari dalam diri (inner conviction) untuk menghadapi ribuan pasang mata tanpa goyah.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Leadership',
      description: 'Memadukan keahlian orasi dengan kecerdasan sosial dalam memandu tim, mendelegasikan visi, dan menggerakkan komunitas.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Mic,
      title: 'Communication',
      description: 'Menyampaikan gagasan rumit menjadi susunan bahasa yang ringkas, persuasif, mengalir ramah, dan melekat di ingatan.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Handshake,
      title: 'Collaboration',
      description: 'Mempertemukan ragam bakat intelektual guna merealisasikan ide-ide besar melalui sinergi vokal maupun kontribusi nyata.',
      color: 'from-teal-500 to-emerald-500',
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white/20 dark:bg-transparent border-t border-slate-100/50 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider">
            <Compass size={14} />
            <span>Mengenal Kami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Seni Berbicara untuk{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Menginspirasi Dunia
            </span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Public Speaking Organization didirikan untuk mewadahi potensi retorika mahasiswa yang bercita-cita menjadi pilar penyampai kebenaran dan inspirator perubahan bangsa.
          </p>
        </div>

        {/* Tab Layout (Sejarah vs Visi Misi vs Tujuan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Tab Selection List (Left on Desktop) */}
          <div className="lg:col-span-4 space-y-3">
            <button
              onClick={() => setActiveTab('visi-misi')}
              className={`w-full text-left p-4 rounded-2xl transition-all text-sm font-bold flex items-center justify-between ${
                activeTab === 'visi-misi'
                  ? 'bg-gradient-to-r from-blue-650/15 to-indigo-650/15 border-2 border-blue-500/40 text-blue-700 dark:text-blue-400 shadow-lg shadow-blue-500/5'
                  : 'glass text-slate-600 dark:text-slate-400 hover:bg-slate-200/20 dark:hover:bg-slate-850/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl transition-colors ${activeTab === 'visi-misi' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
                  <Target size={18} />
                </div>
                <span>Visi & Misi Kami</span>
              </div>
              <ChevronRight size={16} />
            </button>

            <button
              onClick={() => setActiveTab('sejarah')}
              className={`w-full text-left p-4 rounded-2xl transition-all text-sm font-bold flex items-center justify-between ${
                activeTab === 'sejarah'
                  ? 'bg-gradient-to-r from-blue-650/15 to-indigo-650/15 border-2 border-blue-500/40 text-blue-700 dark:text-blue-400 shadow-lg shadow-blue-500/5'
                  : 'glass text-slate-600 dark:text-slate-400 hover:bg-slate-200/20 dark:hover:bg-slate-850/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl transition-colors ${activeTab === 'sejarah' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
                  <Compass size={18} />
                </div>
                <span>Sejarah Organisasi</span>
              </div>
              <ChevronRight size={16} />
            </button>

            <button
              onClick={() => setActiveTab('tujuan')}
              className={`w-full text-left p-4 rounded-2xl transition-all text-sm font-bold flex items-center justify-between ${
                activeTab === 'tujuan'
                  ? 'bg-gradient-to-r from-blue-650/15 to-indigo-650/15 border-2 border-blue-500/40 text-blue-700 dark:text-blue-400 shadow-lg shadow-blue-500/5'
                  : 'glass text-slate-600 dark:text-slate-400 hover:bg-slate-200/20 dark:hover:bg-slate-850/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl transition-colors ${activeTab === 'tujuan' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
                  <Award size={18} />
                </div>
                <span>Tujuan Organisasi</span>
              </div>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Dynamic Tab Panel Display (Right on Desktop) */}
          <div className="lg:col-span-8 glass-card p-6 sm:p-8 rounded-3xl min-h-[300px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeTab === 'visi-misi' && (
                <motion.div
                  key="visi-misi"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 text-left"
                >
                  <div>
                    <h4 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
                      <Target size={18} className="text-blue-600 dark:text-blue-400" />
                      <span>VISI</span>
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-350 leading-relaxed italic border-l-4 border-blue-500 pl-4">
                      "Menjadi pusat inkubator dan pengembangan kompetensi public speaking nomor satu di Indonesia yang menghasilkan orator berintegritas tinggi, berjiwa pemimpin, komparatif, dan berdaya saing global pada tahun 2030."
                    </p>
                  </div>

                  <div className="pt-2">
                    <h4 className="text-xl font-bold bg-gradient-to-r from-purple-650 to-pink-650 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                      <Compass size={18} className="text-purple-600 dark:text-purple-400" />
                      <span>MISI</span>
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {[
                        'Menyelenggarakan pelatihan sistematis berbasis kurikulum vokasional komunikasi mutakhir.',
                        'Mengirimkan delegasi terbaik dalam kompetisi orasi dan debat nasional serta internasional.',
                        'Membangun jejaring kolaborasi kepemimpinan dengan alumni dan tokoh industri media.',
                        'Mendukung keterbukaan opini akademis yang sehat lewat ruang diskusi publik mahasiswa.'
                      ].map((misiLine, index) => (
                        <li key={index} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                          <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{misiLine}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === 'sejarah' && (
                <motion.div
                  key="sejarah"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 text-left"
                >
                  <h4 className="text-xl font-bold text-slate-950 dark:text-white">
                    Latar Belakang & Langkah Awal
                  </h4>
                  <p className="text-sm text-slate-755 dark:text-slate-350 leading-relaxed">
                    Dilahirkan pada tahun 2018 dari inisiatif 7 mahasiswa berprestasi yang melihat kesenjangan percaya diri antar mahasiswa dalam berorasi ilmiah di tingkat kampus. Mulanya sebagai komunitas kecil independen, organisasi ini berkembang pesat hingga diakui rektorat sebagai organisasi resmi di bawah naungan Wakil Rektor Kemahasiswaan.
                  </p>
                  <p className="text-sm text-slate-755 dark:text-slate-350 leading-relaxed">
                    Hingga tahun 2026, PSO terus bersinergi menyelenggarakan ratusan lokakarya komunikasi, mencetak alumni-alumni sukses yang menembus korporasi multinasional, penyiar televisi utama, serta memenangkan belasan piala nasional.
                  </p>
                </motion.div>
              )}

              {activeTab === 'tujuan' && (
                <motion.div
                  key="tujuan"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 text-left"
                >
                  <h4 className="text-xl font-bold text-slate-950 dark:text-white">
                    Tujuan Pembentukan
                  </h4>
                  <p className="text-sm text-slate-755 dark:text-slate-350 leading-relaxed mb-4">
                    Organisasi ini bukan sekedar forum omong kosong. Kami menargetkan sasaran pencapaian nyata bagi seluruh anggotanya:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <h5 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">Mental & Aura</h5>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">Menghilangkan ketakutan berbicara di segala panggung formal.</p>
                    </div>
                    <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <h5 className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase">Karir & Profesionalitas</h5>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">Membuka jalan berkarir di bidang PR, Media, dan Management Trainee.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Core Values Section (Bento Grid) */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Nilai Inti (Core Values) Kami
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto mt-1.5">
              Fondasi utama kepribadian yang tertanam kuat dalam setiap gerak-gerik kader Public Speaking Organization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-6 glass-card rounded-2xl overflow-hidden shadow-sm transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
                >
                  {/* Small colored glow bg on hover */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${val.color} opacity-0 group-hover:opacity-10 blur-[40px] transition-opacity duration-500 rounded-full`} />

                  <div className="space-y-4 text-left">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-tr ${val.color} text-white shadow-md transform group-hover:scale-105 transition-transform duration-300`}>
                      <IconComp size={20} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {val.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
