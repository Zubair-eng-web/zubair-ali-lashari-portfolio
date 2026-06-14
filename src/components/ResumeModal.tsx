import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, MapPin, Download, Check, Globe, GraduationCap, Briefcase, Sparkles, Printer } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" id="resume-modal">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030712]/95 backdrop-blur-md"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-3xl rounded-3xl bg-[#090e1a] border border-white/10 shadow-2xl overflow-hidden z-20 flex flex-col max-h-[90vh]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            {/* Modal header */}
            <div className="p-6 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#06b6d4] uppercase">Professional Dossier</span>
                <h3 id="resume-modal-title" className="text-xl font-bold text-white tracking-tight">Zubair Ali Lashari Resume</h3>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium text-xs flex items-center gap-1.5 transition-all"
                  id="resume-print-btn"
                  title="Print Portfolio Curriculum Vitae"
                  aria-label="Print resume"
                >
                  <Printer className="w-4 h-4" /> <span className="hidden sm:inline">Print CV</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/20 border border-white/15 text-white transition-all"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal CV Body - Print-ready area */}
            <div className="p-8 overflow-y-auto space-y-8 flex-grow select-text" id="resume-print-area">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 pb-6 border-b border-white/5">
                <div>
                  <h1 className="text-3xl font-bold text-white tracking-tight">Zubair Ali Lashari</h1>
                  <p className="text-cyan-400 font-mono text-sm uppercase mt-1 tracking-wider">Frontend & Backend Web Developer</p>
                  <p className="text-xs text-slate-400 max-w-md mt-3 leading-relaxed">
                    Sought-after creator specialized in assembling beautiful, fast layouts integrated with custom secure server-side routes and MongoDB clusters.
                  </p>
                </div>
                
                {/* Micro contact array */}
                <div className="space-y-1.5 text-xs text-gray-400 font-mono">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    <span>zl7045672@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    <span>+92 319 3289538</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Pakistan (Remote)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>github.com/Zubair-eng-web</span>
                  </div>
                </div>
              </div>

              {/* Core focus block */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left col - stats, competencies, education */}
                <div className="space-y-6 md:col-span-1 border-r border-white/5 pr-4">
                  <div>
                    <h3 className="text-xs font-mono font-semibold text-white/50 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Technical Core
                    </h3>
                    <ul className="space-y-2 text-xs text-gray-300 font-mono">
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> React / Next.js</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> TypeScript Core</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Tailwind CSS</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Node / Express.js</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> MongoDB Schemas</li>
                      <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Git / Branching</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono font-semibold text-white/50 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-cyan-400" /> Education
                    </h3>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-white">Associate Web Engineer</p>
                      <p className="text-[10px] text-gray-400">Self-Directed Academy Academy</p>
                      <p className="text-[10px] text-cyan-400 font-mono">2023 - 2024</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-mono font-semibold text-white/50 uppercase tracking-widest mb-3">
                      Languages
                    </h3>
                    <ul className="space-y-1 text-xs text-gray-400 font-mono">
                      <li>English (Professional)</li>
                      <li>Urdu / Sindhi (Native)</li>
                    </ul>
                  </div>
                </div>

                {/* Right col - narrative details */}
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-xs font-mono font-semibold text-white/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-cyan-400" /> Coded Accomplishments
                    </h3>
                    <div className="space-y-6">
                      <div className="relative border-l border-white/10 pl-4">
                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-cyan-400" />
                        <h4 className="text-sm font-semibold text-white">Full Stack Web Developer Freelance</h4>
                        <p className="text-[10px] text-cyan-400 font-mono my-1">Fiverr, Upwork, Remote Clients • 2024 - Present</p>
                        <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                          Assembling lightweight React templates, managing responsive flexbox grids via Tailwind CSS. Synchronizing server queries with secure Express REST APIs caching datasets inside scalable MongoDB tables.
                        </p>
                      </div>

                      <div className="relative border-l border-white/10 pl-4">
                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-cyan-400" />
                        <h4 className="text-sm font-semibold text-white">Production Case Studies Author</h4>
                        <p className="text-[10px] text-cyan-400 font-mono my-1">Personal Laboratory Repository • 2024 - Present</p>
                        <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                          Authored a major electronic marketplace mockup (Amazon Clone), designed botanical sales catalogs (Greenie Flower E-commerce), and established heavy financial analytics telemetry charts with custom rendering limits.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                    <h4 className="text-xs font-bold text-cyan-400 font-mono uppercase mb-1">Career Goal Statement</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      To deliver high performance digital solutions for remote clients and agencies. Focused on clean, responsive frontend structures, token secure database layers, and zero friction collaboration during agile sprints.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Print Styling injected inside component */}
            <style>{`
              @media print {
                body * {
                  visibility: hidden;
                }
                #resume-print-area, #resume-print-area * {
                  visibility: visible;
                }
                #resume-print-area {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  background: white !important;
                  color: black !important;
                  padding: 40px !important;
                }
                #resume-print-area h1,
                #resume-print-area h2,
                #resume-print-area h3,
                #resume-print-area h4,
                #resume-print-area text-white,
                #resume-print-area span {
                  color: black !important;
                }
                #resume-print-area .text-cyan-400,
                #resume-print-area .text-violet-400 {
                  color: #0284c7 !important;
                }
                #resume-print-area .text-gray-400,
                #resume-print-area .text-gray-300,
                #resume-print-area .text-slate-400 {
                  color: #4b5563 !important;
                }
                #resume-print-area .bg-cyan-500\/5 {
                  background: #f0f9ff !important;
                  border: 1px solid #bae6fd !important;
                }
              }
            `}</style>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
