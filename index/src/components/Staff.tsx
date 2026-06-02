import { useState } from 'react';
import { staticStaff, Staff } from '../types';
import { Users, Instagram, Linkedin, MessageSquare, Phone, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function StaffList() {
  const [activeTab, setActiveTab] = useState<'All' | 'Pengurus Inti' | 'Kepala Divisi'>('All');

  const categories = [
    { id: 'All', label: 'Semual Pengurus' },
    { id: 'Pengurus Inti', label: 'BPH / Pengurus Inti' },
    { id: 'Kepala Divisi', label: 'Ketua Divisi / BPH Pendukung' }
  ];

  const filteredStaff = staticStaff.filter((person) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Pengurus Inti') return person.department === 'Pengurus Inti';
    return person.department !== 'Pengurus Inti';
  });

  return (
    <section
      id="staff"
      className="py-24 bg-transparent border-t border-slate-100/30 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300 text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-bold uppercase tracking-wider">
            <Users size={14} className="text-indigo-600 dark:text-indigo-400" />
            <span>Kabinet Speaker Unggul</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Struktur Kepengurusan{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-650 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Kabinet Retorika 2026
            </span>
          </h2>
          <p className="text-slate-650 dark:text-slate-400 text-xs sm:text-sm max-w-lg mx-auto font-semibold leading-relaxed">
            Sinergi kolaborasi pemimpin berdedikasi tinggi yang menggerakkan jalannya visi orasi di tingkat kampus dan nasional.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap" id="staff-category-tab">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === cat.id
                  ? 'bg-blue-600 text-white border-2 border-blue-500 shadow-md shadow-blue-500/10'
                  : 'glass text-slate-500 dark:text-slate-400 hover:bg-slate-100/30 dark:hover:bg-slate-900/30'
              }`}
              id={`staff-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Officer Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStaff.map((person) => (
            <div
              key={person.id}
              className="glass-card p-5 rounded-[2.2rem] hover:shadow-xl group transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden flex flex-col items-center text-center"
              id={`staff-card-${person.id}`}
            >
              {/* Profile image with stylized glass card background */}
              <div className="relative w-36 h-36 mb-5 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 rounded-full scale-102 blur-[6px] opacity-35 group-hover:opacity-75 transition-opacity" />
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover rounded-full relative z-10 border-4 border-white dark:border-slate-900"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Badges and Names */}
              <div className="space-y-1 z-10">
                <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded-full border border-blue-100 dark:border-blue-900/30">
                  {person.department}
                </span>
                <h3 className="text-base font-black text-slate-900 dark:text-white pt-1 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
                  {person.name}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                  {person.role}
                </p>
              </div>

              {/* Social Media Link Icons */}
              <div className="flex gap-2.5 pt-5 mt-auto z-10 border-t border-slate-100/30 dark:border-slate-850/30 w-full justify-center">
                
                {person.socials.instagram && (
                  <a
                    href={`https://instagram.com/${person.socials.instagram.substring(1)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 glass hover:bg-pink-100/20 text-slate-400 hover:text-pink-500 rounded-2xl transition-all"
                    aria-label="Instagram Profile"
                  >
                    <Instagram size={15} />
                  </a>
                )}

                {person.socials.linkedin && (
                  <a
                    href={`https://linkedin.com/${person.socials.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 glass hover:bg-blue-100/20 text-slate-400 hover:text-blue-500 rounded-2xl transition-all"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={15} />
                  </a>
                )}

                {person.socials.whatsapp && (
                  <a
                    href={`https://wa.me/${person.socials.whatsapp.replace('+', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 glass hover:bg-emerald-100/20 text-slate-400 hover:text-emerald-500 rounded-2xl transition-all"
                    aria-label="WhatsApp Contact"
                  >
                    <Phone size={14} />
                  </a>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
