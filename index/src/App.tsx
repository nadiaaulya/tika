import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Events from './components/Events';
import StaffList from './components/Staff';
import Achievements from './components/Achievements';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Registration from './components/Registration';
import Footer from './components/Footer';
import { Sparkles, Mic2, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true); // Default to a stunning high-end Dark Mode
  const [activeSection, setActiveSection] = useState('hero');
  const [loading, setLoading] = useState(true);
  const [blogSearchQuery, setBlogSearchQuery] = useState('');

  // Apply dark class to body so sub-containers register tailwind dark prefix
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Loading Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Update active navigation items based on viewport scroll thresholds
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'programs', 'events', 'staff', 'achievements', 'gallery', 'blog', 'register', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 85,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const handleNavbarSearchToggle = () => {
    // Automatically focus search area by scrolling directly to blog section
    scrollToSection('blog');
    const searchInput = document.getElementById('blog-search-innerinput');
    if (searchInput) {
      searchInput.focus();
    }
  };

  return (
    <>
      {/* 2026 Custom High-Fidelity Loading Screen with glowing microphone waves */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-100 bg-slate-950 flex flex-col items-center justify-center text-white"
            id="global-preloader-panel"
          >
            <div className="relative flex flex-col items-center space-y-6">
              
              {/* Soundwaves glowing anim */}
              <div className="flex items-end gap-1.5 h-10 mb-2">
                {[2, 4, 3, 5, 2, 4, 3, 4, 2].map((heightScale, idx) => (
                  <span
                    key={idx}
                    className={`w-1 rounded-full bg-gradient-to-t from-blue-600 to-purple-500 animate-[pulse_1.2s_infinite]`}
                    style={{
                      height: `${heightScale * 8}px`,
                      animationDelay: `${idx * 150}ms`
                    }}
                  />
                ))}
              </div>

              {/* Glowing Mic Emblem */}
              <div className="p-4 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl shadow-xl shadow-blue-500/10">
                <Mic2 size={28} className="animate-pulse" />
              </div>

              {/* Brand label titles */}
              <div className="text-center space-y-1.5">
                <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">
                  Kabinet Retorika 2026
                </h2>
                <h3 className="text-base font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Public Speaking Organization
                </h3>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main app container supporting dark/light switching classes */}
      <div className={darkMode ? 'dark min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500/20 antialiased overflow-hidden' : 'min-h-screen bg-white text-slate-800 font-sans selection:bg-blue-500/20 antialiased overflow-hidden'}>
        
        {/* Sticky Header Nav */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          activeSection={activeSection}
          scrollToSection={scrollToSection}
          onSearchToggle={handleNavbarSearchToggle}
        />

        {/* Section Modules */}
        <main className="relative">
          
          {/* Home Section */}
          <Hero scrollToSection={scrollToSection} />

          {/* About Us Section */}
          <About />

          {/* Program Kerja Section */}
          <Programs />

          {/* Event Management Section */}
          <Events />

          {/* Staff Section */}
          <StaffList />

          {/* Achievements Section */}
          <Achievements />

          {/* Gallery Section */}
          <Gallery />

          {/* Blog & News Section */}
          <Blog searchQuery={blogSearchQuery} setSearchQuery={setBlogSearchQuery} />

          {/* Registration Form Section */}
          <Registration />

        </main>

        {/* Footer incorporating location, testimonials, and FAQs */}
        <Footer scrollToSection={scrollToSection} />

        {/* Floating background neon spheres for premium luxury dark mode finish */}
        <div className="absolute top-[220vh] right-0 w-[40rem] h-[40rem] bg-indigo-500/5 dark:bg-indigo-500/3 blur-[180px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-[480vh] left-0 w-[45rem] h-[45rem] bg-blue-500/5 dark:bg-purple-500/3 blur-[200px] rounded-full pointer-events-none -z-10" />

      </div>
    </>
  );
}

