import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
  onSearchToggle: () => void;
}

export default function Navbar({
  darkMode,
  setDarkMode,
  activeSection,
  scrollToSection,
  onSearchToggle
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'Tentang' },
    { id: 'programs', label: 'Program' },
    { id: 'events', label: 'Event & Kalender' },
    { id: 'staff', label: 'Struktur' },
    { id: 'achievements', label: 'Prestasi' },
    { id: 'gallery', label: 'Galeri' },
    { id: 'blog', label: 'Artikel & Tips' },
    { id: 'register', label: 'Pendaftaran' },
    { id: 'contact', label: 'Kontak' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavItemClick = (id: string) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md shadow-lg border-b border-white/20 dark:border-slate-800/20'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              onClick={() => handleNavItemClick('hero')}
              className="flex items-center gap-2 cursor-pointer group"
              id="navbar-logo-container"
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <span className="text-lg">P</span>
                <span className="text-xs absolute bottom-0.5 right-0.5 bg-yellow-500 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-900"></span>
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold bg-gradient-to-r from-blue-700 to-indigo-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent leading-none">
                  PSO Campus
                </h1>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider uppercase mt-0.5">
                  Public Speaking Org
                </p>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/40 dark:bg-slate-800/40 p-1 rounded-full border border-slate-200/20 dark:border-slate-700/20 shadow-inner">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                      isActive
                        ? 'text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                    id={`nav-item-${item.id}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBackground"
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 rounded-full -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              {/* Search Toggle */}
              <button
                onClick={onSearchToggle}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl transition-colors"
                id="toggle-navbar-search"
                aria-label="Search articles"
              >
                <Search size={18} />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl transition-colors"
                id="toggle-navbar-theme"
                aria-label="Toggle theme mode"
              >
                {darkMode ? <Sun size={18} className="text-yellow-400 animate-spin-slow" /> : <Moon size={18} />}
              </button>

              {/* Join Mobile Quick Action Button */}
              <button
                onClick={() => handleNavItemClick('register')}
                className="hidden md:flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 rounded-full shadow-lg hover:shadow-blue-500/25 dark:hover:shadow-purple-500/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
                id="navbar-join-button-desktop"
              >
                <Sparkles size={14} />
                <span>Gabung</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl transition-colors"
                id="navbar-menu-toggle-mobile"
                aria-label="Toggle mobile menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[64px] left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 shadow-xl overflow-y-auto max-h-[85vh] lg:hidden"
            id="mobile-drawer-container"
          >
            <div className="px-4 py-6 space-y-2">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase px-3 mb-2">
                Navigasi Menu
              </p>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600 dark:border-blue-500'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    id={`mobile-nav-${item.id}`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></span>}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handleNavItemClick('register')}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-purple-600 rounded-xl shadow-lg shadow-blue-500/20"
                  id="navbar-join-button-mobile"
                >
                  <Sparkles size={16} />
                  <span>Daftar Anggota Baru</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
