import { useState, ChangeEvent, FormEvent } from 'react';
import { Sparkles, Send, CheckCircle2, Phone, HelpCircle, Loader2, Award, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    nim: '',
    prodi: '',
    angkatan: '2025',
    email: '',
    whatsapp: '',
    motivation: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const angkatanOptions = ['2023', '2024', '2025', '2026'];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Field safety checks
    if (!formData.name || !formData.nim || !formData.prodi || !formData.email || !formData.whatsapp || !formData.motivation) {
      setErrorMsg('Harap lengkapi semua baris kolom pengisian formulir.');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  return (
    <section
      id="register"
      className="py-24 bg-transparent border-t border-slate-100/30 dark:border-slate-850/20 backdrop-blur-md transition-colors duration-300 relative overflow-hidden text-left"
    >
      {/* Background soft ambient gradient mesh lamps */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Informational Column Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-200/50 dark:border-blue-900/30">
              <Sparkles size={14} className="text-blue-500" />
              <span>Penerimaan Anggota 2026</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-905 dark:text-white leading-tight">
              Langkah Awal Menjadi <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-650 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Komunikator Ulung!
              </span>
            </h2>

            <p className="text-slate-655 dark:text-slate-400 text-xs sm:text-sm font-semibold leading-relaxed">
              Bergabunglah dengan keluarga besar Public Speaking Organization Universitas. Kami membimbing Anda dari nol—mulai dari melatih kejelasan vokal awal hingga memukau dewan juri di podium nasional.
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-4 glass-card rounded-2xl flex gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/30 text-indigo-650 dark:text-indigo-400 h-fit shrink-0">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Fokus & Akselerasi Kelas</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Metodologi coaching intensif 1on1 langsung dibimbing oleh juri & pemenang debat nasional.</p>
                </div>
              </div>

              <div className="p-4 glass-card rounded-2xl flex gap-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-teal-100 dark:bg-teal-950/30 text-teal-650 dark:text-teal-400 h-fit shrink-0">
                  <Send size={18} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Gratis & Pembekalan E-Certificate</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">Tidak dipungut biaya bulanan apapun sepeser pun. Dapatkan E-Certificate SKKM rektorat resmi.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form container block Right */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-10 rounded-[2.5rem] shadow-xl relative min-h-[460px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="register-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="mb-6">
                      <h3 className="text-lg font-black text-slate-900 dark:text-white">Formulir Keanggotaan Resmi</h3>
                      <p className="text-[11px] text-slate-500 mt-1">Form ini terintegrasi secara otomatis. Silakan lengkapi data profil akademis Anda.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Nama */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">Nama Lengkap</label>
                          <input
                            type="text"
                            name="name"
                            required
                            placeholder="Contoh: Sarah Amalia"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
                          />
                        </div>

                        {/* NIM */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">NIM (Nomor Induk Mahasiswa)</label>
                          <input
                            type="text"
                            name="nim"
                            required
                            placeholder="Contoh: 2109106041"
                            value={formData.nim}
                            onChange={handleInputChange}
                            className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Prodi */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">Program Studi / Jurusan</label>
                          <input
                            type="text"
                            name="prodi"
                            required
                            placeholder="Contoh: Ilmu Komunikasi"
                            value={formData.prodi}
                            onChange={handleInputChange}
                            className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
                          />
                        </div>

                        {/* Angkatan */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">Angkatan Masuk</label>
                          <select
                            name="angkatan"
                            value={formData.angkatan}
                            onChange={handleInputChange}
                            className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-bold"
                          >
                            {angkatanOptions.map((opt) => (
                              <option key={opt} value={opt} className="dark:bg-slate-905 bg-slate-100 text-slate-900 dark:text-white">
                                Angkatan {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Email */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">E-Mail Mahasiswa</label>
                          <input
                            type="email"
                            name="email"
                            required
                            placeholder="Contoh: sarah@student.ac.id"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
                          />
                        </div>

                        {/* WhatsApp */}
                        <div className="space-y-1.5 text-left">
                          <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">Nomor WhatsApp Aktif</label>
                          <input
                            type="tel"
                            name="whatsapp"
                            required
                            placeholder="Contoh: +628212345678"
                            value={formData.whatsapp}
                            onChange={handleInputChange}
                            className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-semibold"
                          />
                        </div>
                      </div>

                      {/* Motivasi */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-[10px] font-black uppercase text-slate-420 dark:text-slate-400 tracking-wider">Motivasi Bergabung (1-2 Kalimat)</label>
                        <textarea
                          name="motivation"
                          rows={3}
                          required
                          placeholder="Mengapa Anda bertekad melatih kemampuan berkomunikasi bersama PSO?"
                          value={formData.motivation}
                          onChange={handleInputChange}
                          className="w-full text-xs px-4 py-3 glass rounded-xl focus:outline-none focus:border-blue-500 font-semibold resize-none"
                        />
                      </div>

                      {/* Warnings and errors info */}
                      {errorMsg && <p className="text-[10px] text-red-500 font-bold">{errorMsg}</p>}

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-850 w-full flex justify-end">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-650 dark:from-blue-500 dark:to-purple-600 rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                          id="btn-submit-registration"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 size={14} className="animate-spin" />
                              <span>Memproses Berkas...</span>
                            </>
                          ) : (
                            <>
                              <Send size={14} />
                              <span>Ajukan Pendaftaran Anggota</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                ) : (
                  // Custom Certificate of completion / success mock
                  <motion.div
                    key="register-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center space-y-6"
                  >
                    <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-inner">
                      <CheckCircle2 size={32} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">Pendaftaran Sukses Diajukan!</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold max-w-sm mx-auto leading-relaxed">
                        Data diri Anda atas nama <span className="font-bold text-slate-900 dark:text-white">{formData.name}</span> telah resmi tercatat dalam manifes antrian wawancara PSO 2026.
                      </p>
                    </div>

                    {/* Styled verification receipt */}
                    <div className="p-5 glass rounded-[2rem] max-w-[420px] mx-auto text-left space-y-3.5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rotate-45 transform translate-x-4 -translate-y-4" />
                      
                      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-2.5">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resi Pengajuan</span>
                        <span className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 tracking-wider">PSO/STAT/A-2026/01</span>
                      </div>

                      <div className="grid grid-cols-2 gap-y-2.5 text-slate-600 dark:text-slate-400 text-xs font-semibold">
                        <div>
                          <p className="text-[9px] uppercase font-black text-slate-405">NIM Mahasiswa</p>
                          <p className="text-slate-900 dark:text-white font-mono">{formData.nim}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase font-black text-slate-405">Program Studi</p>
                          <p className="text-slate-900 dark:text-white">{formData.prodi}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase font-black text-slate-405">Angkatan</p>
                          <p className="text-slate-900 dark:text-white">Kabinet {formData.angkatan}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase font-black text-slate-405">Status Review</p>
                          <p className="text-emerald-500 font-bold uppercase tracking-wider flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Menunggu Wawancara</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-normal max-w-sm mx-auto">
                      *Tim divisi humas kami akan menghubungi nomor WhatsApp Anda (<span className="font-bold">{formData.whatsapp}</span>) dalam jangka waktu 1x24 jam guna pengiriman tautan jadwal wawancara mandiri.
                    </p>

                    <div className="pt-4 flex justify-center">
                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            name: '',
                            nim: '',
                            prodi: '',
                            angkatan: '2025',
                            email: '',
                            whatsapp: '',
                            motivation: ''
                          });
                        }}
                        className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1.5"
                      >
                        <ArrowLeft size={14} />
                        <span>Isi Formulir Baru</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
