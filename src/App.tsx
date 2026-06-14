import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Code, FileText, Github, Linkedin, MessageSquare, 
  Menu, X, ArrowUp, Calendar, Clock, Monitor, Sparkles, Send, MapPin, CheckCircle
} from 'lucide-react';

// Modular component imports
import Loader from './components/Loader';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showToTop, setShowToTop] = useState(false);

  // UTC clock coordinates
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    // Scroll tracking
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowToTop(window.scrollY > 400);

      // Active segment sensing
      const sections = ['home', 'about', 'skills', 'projects', 'services', 'experience', 'testimonials', 'contact'];
      for (const sect of sections) {
        const el = document.getElementById(sect);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSegment(sect);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Dynamic UTC update
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Quick navigation scroll
  const handleScrollToSegment = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Services', target: 'services' },
    { label: 'Timeline', target: 'experience' },
    { label: 'Testimonials', target: 'testimonials' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <>
      <AnimatePresence>
        {isLoading ? (
          <Loader onComplete={() => setIsLoading(false)} />
        ) : (
          <div className="min-h-screen bg-[#030712] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden relative">
            
            {/* Elegant Fixed Top Header Navbar */}
            <header className="fixed top-0 left-0 right-0 z-40 bg-[#030712]/75 backdrop-blur-md border-b border-white/5 h-16 sm:h-20 flex items-center">
              {/* Dynamic scroll progress line */}
              <div 
                className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-100" 
                style={{ width: `${scrollProgress}%` }}
              />

              <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
                {/* Brand Logo */}
                <span 
                  onClick={() => handleScrollToSegment('home')} 
                  className="text-lg font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400 cursor-pointer select-none"
                >
                  ZUBAIR.DEV
                </span>

                {/* Desk Menu Link Array */}
                <nav className="hidden lg:flex items-center space-x-1.5 bg-white/5 border border-white/10 p-1.5 rounded-full">
                  {navLinks.map((link) => (
                    <button
                      type="button"
                      key={link.target}
                      onClick={() => handleScrollToSegment(link.target)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all uppercase font-mono cursor-pointer ${
                        activeSegment === link.target 
                          ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400' 
                          : 'text-gray-400 hover:text-white border border-transparent'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>

                {/* UTC clock info / system metric panel */}
                <div className="hidden md:flex items-center space-x-3 text-[10px] text-gray-400 font-mono bg-white/5 p-2 rounded-xl border border-white/5">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    <span>{utcTime || 'Syncing UTC clock...'}</span>
                  </div>
                </div>

                {/* Native mobile drawer toggler */}
                <button 
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white lg:hidden transition-all"
                  aria-label="Toggle mobile directory"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </header>

            {/* Mobile directory drawer */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="fixed inset-x-0 top-16 bg-[#030712] border-b border-white/10 z-30 p-6 flex flex-col space-y-3 lg:hidden shadow-2xl"
                  id="mobile-drawer"
                >
                  {navLinks.map((link) => (
                    <button
                      type="button"
                      key={link.target}
                      onClick={() => handleScrollToSegment(link.target)}
                      className={`w-full py-3 px-4 rounded-xl text-left text-xs font-mono font-medium tracking-wide transition-all border border-transparent ${
                        activeSegment === link.target
                          ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label.toUpperCase()}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Section 1: Hero Section */}
            <section id="home" className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden bg-gradient-to-b from-[#050915] to-[#030712]">
              {/* Dynamic glass backplate floating background */}
              <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-gradient-to-br from-cyan-400/10 to-transparent rounded-full blur-[100px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-gradient-to-tr from-violet-400/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

              {/* Grid line specs */}
              <div className="absolute inset-0 bg-[#030712] bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem]" />

              <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Text panel left */}
                  <div className="lg:col-span-8 space-y-8 flex flex-col items-start text-left">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex items-center gap-2 px-3  py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-medium text-cyan-400 uppercase tracking-widest"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-cyan-400" /> Contract & Remote Ready
                    </motion.div>

                    <div className="space-y-4">
                      {/* Name Header */}
                      <motion.h1
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-2 leading-[0.95]"
                      >
                        Hi, I'm Zubair Ali Lashari
                      </motion.h1>

                      {/* Sub-label Title */}
                      <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-400 uppercase font-mono"
                      >
                        Frontend & Backend Web Developer
                      </motion.p>
                      
                      {/* Narrative summary text */}
                      <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="text-gray-400 max-w-2xl text-base sm:text-lg leading-relaxed pt-2"
                      >
                        I create modern, fast and responsive web applications with premium UI and scalable backend solutions. Engineered for conversion and remote company scaling parameters.
                      </motion.p>
                    </div>

                    {/* Master Actions Buttons Grid */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto"
                      id="hero-ctas"
                    >
                      <button
                        type="button"
                        onClick={() => handleScrollToSegment('projects')}
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer shadow-lg shadow-cyan-500/10"
                        id="cta-view-projects"
                      >
                        <Code className="w-4 h-4" /> View Projects
                      </button>

                      <button
                        type="button"
                        onClick={() => handleScrollToSegment('contact')}
                        className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                        id="cta-contact-me"
                      >
                        <MessageSquare className="w-4 h-4 text-cyan-400" /> Contact Me
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsResumeOpen(true)}
                        className="px-6 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                        id="cta-download-resume"
                      >
                        <FileText className="w-4 h-4 text-emerald-400" /> Download Resume
                      </button>
                    </motion.div>

                    {/* External Quick Link Cards */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="pt-8 border-t border-white/5 w-full flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400"
                      id="hero-quick-socials"
                    >
                      <span className="text-gray-500 uppercase tracking-widest text-[10px]">Secure Portals:</span>
                      <a 
                        href="https://github.com/Zubair-eng-web" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-300 hover:text-white hover:border-white/15 transition-all"
                      >
                        <Github className="w-4 h-4 text-cyan-400" /> GitHub Profile
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/zubair-lashari-2674b7411" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-300 hover:text-white hover:border-white/15 transition-all"
                      >
                        <Linkedin className="w-4 h-4 text-[#06b6d4]" /> LinkedIn Node
                      </a>
                      <a 
                        href="https://wa.me/923193289538" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 hover:bg-emerald-500/10 transition-all"
                      >
                        <MessageSquare className="w-4 h-4 text-emerald-400" /> WhatsApp Direct
                      </a>
                    </motion.div>
                  </div>

                  {/* Aesthetic Widget Right */}
                  <div className="hidden lg:col-span-4 lg:flex justify-end relative">
                    <motion.div
                      initial={{ opacity: 0, rotate: 5, scale: 0.95 }}
                      animate={{ opacity: 0.9, rotate: 0, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      className="p-8 rounded-3xl bg-[#0a0f1d] border border-white/10 shadow-2xl relative w-80 space-y-6 overflow-hidden"
                      id="hero-telemetry-widget"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
                      
                      {/* Interactive server node indicators */}
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 pb-3 border-b border-white/5">
                        <span className="flex items-center gap-1.5"><Monitor className="w-3.5 h-3.5 text-cyan-400" /> ACTIVE SHELL</span>
                        <span className="text-emerald-400 animate-pulse">● STABLE</span>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-[10px] font-mono text-gray-500 uppercase">Core Operator</p>
                          <p className="text-sm font-semibold text-white">Zubair Ali Lashari</p>
                        </div>

                        <div>
                          <p className="text-[10px] font-mono text-gray-500 uppercase">Location Latitude</p>
                          <span className="text-xs font-mono text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> Pakistan (UTC+5)</span>
                        </div>

                        <div>
                          <p className="text-[10px] font-mono text-gray-500 uppercase">Framework Coverage</p>
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/10 text-[9px] font-mono">REACT</span>
                            <span className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/10 text-[9px] font-mono">NEXT.JS</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 text-[9px] font-mono">NODE</span>
                            <span className="px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/10 text-[9px] font-mono">TS</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-300 bg-white/5 p-4 rounded-xl">
                        <span>Fiverr / Upwork:</span>
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> VERIFIED
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: About Me */}
            <About />

            {/* Section 3: Tech Stack / Skills */}
            <Skills />

            {/* Section 4: Projects Portfolio Casestudies */}
            <Projects />

            {/* Section 5: Services and Pricing estimates */}
            <Services />

            {/* Section 6: Experience path Roadmap */}
            <Timeline />

            {/* Section 7: client recommendations Testimonials */}
            <Testimonials />

            {/* Section 8: Secure Message Channel */}
            <Contact />

            {/* Section 9: Professional Footer footer */}
            <footer className="py-12 bg-[#030712] border-t border-white/10 relative overflow-hidden text-center sm:text-left select-none">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                
                {/* Copyright info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-center sm:justify-start space-x-2">
                    <span className="text-base font-bold text-white">ZUBAIR.DEV</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono text-emerald-400">Available for Freelance & Remote Opportunities</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} Zubair Ali Lashari. Crafted featuring premium luxury components.
                  </p>
                </div>

                {/* Back to top or direct email buttons */}
                <div className="flex flex-col sm:flex-row items-center sm:justify-end gap-4" id="footer-actions">
                    <button
                      type="button"
                      onClick={() => handleScrollToSegment('home')}
                      className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5 hover:border-white/10 transition-all flex items-center justify-center gap-2 text-xs font-mono cursor-pointer"
                      title="Return instantly to top"
                    >
                    <ArrowUp className="w-4 h-4 text-cyan-400" /> Scroll Top
                  </button>
                  <a 
                    href="https://wa.me/923193289538"
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/15 text-emerald-400 text-xs font-mono uppercase tracking-wider flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" /> Live Chat
                  </a>
                </div>
              </div>
            </footer>

            {/* Floating WhatsApp Action bubble bottom-right */}
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1 }}
              className="fixed bottom-6 right-6 z-40 group flex items-center space-x-3"
              id="sticky-whatsapp-bubble"
            >
              {/* Floating text suggestion info */}
              <span className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-[#030712]/90 border border-[#22c55e]/30 text-[#22c55e] text-[10px] font-mono tracking-wide backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Instantly Chat on WhatsApp
              </span>

              <a
                href="https://wa.me/923193289538"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 transition-all duration-300 group hover:scale-105 relative cursor-pointer"
              >
                {/* Indicator ping */}
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-red-500 border-2 border-[#030712] text-[9px] font-bold flex items-center justify-center animate-bounce text-white">
                  1
                </span>
                <MessageSquare className="w-6 h-6 animate-pulse" />
              </a>
            </motion.div>

            {/* Dynamic Resume PDF Modal overlay component */}
            <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

            {/* Back to top sticky arrow visible on long scrolls */}
            <AnimatePresence>
              {showToTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => handleScrollToSegment('home')}
                  className="fixed bottom-6 left-6 z-40 p-3.5 rounded-2xl bg-[#090e1a]/90 backdrop-blur-md border border-white/10 text-white hover:border-[#06b6d4]/40 transition-all shadow-xl hover:scale-105 cursor-pointer"
                  id="sticky-back-to-top"
                  title="Return to top section"
                >
                  <ArrowUp className="w-4 h-4 text-cyan-400" />
                </motion.button>
              )}
            </AnimatePresence>

          </div>
        )}
      </AnimatePresence>
    </>
  );
}
