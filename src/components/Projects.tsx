import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Eye, Filter, Sparkles, X, ChevronRight, Check } from 'lucide-react';
import { Project } from '../types';

import amazonImg from '../assets/images/project_amazon_1781458171051.jpg';
import greenieImg from '../assets/images/project_greenie_1781458125213.jpg';
import dashboardImg from '../assets/images/project_dashboard_1781458144330.jpg';
import fullstackImg from '../assets/images/project_fullstack_1781458189030.jpg';
import portfolioImg from '../assets/images/project_portfolio_1781458210057.jpg';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'fullstack'>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'amazon-clone',
      title: 'Amazon Modern Clone',
      description: 'Futuristic product showcase layout featuring clean basket dynamics and checkout workflows.',
      overview: 'This project is a high-fidelity visual overhaul and functional clone of the Amazon storefront. It replicates critical client journeys, including detailed category routing, full instant searching across multiple mock departments, customizable product quantities within persistent sliders, and an interactive payment gateway mockup incorporating security validation triggers.',
      tech: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
      image: amazonImg,
      demoUrl: 'https://github.com/Zubair-eng-web',
      githubUrl: 'https://github.com/Zubair-eng-web',
      category: 'frontend',
      featured: true,
      metrics: 'SEO Optimized (98 Performance Score)'
    },
    {
      id: 'greenie-flower',
      title: 'Greenie Flower E-commerce',
      description: 'Elegant boutique aesthetic plant store with smooth transitions and persistent basket mechanics.',
      overview: 'Greenie is a premier online botanical boutique built to connect lifestyle plant lovers with premium products. The interface uses custom natural green themed grids, full product galleries with absolute zoom previews, sliding filtering drawers that prevent visual page refreshes, and local storage state binding so items are never lost during navigation.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'],
      image: greenieImg,
      demoUrl: 'https://github.com/Zubair-eng-web',
      githubUrl: 'https://github.com/Zubair-eng-web',
      category: 'frontend',
      featured: true,
      metrics: 'Modern design layout optimized for Mobile conversion'
    },
    {
      id: 'dashboard-ui',
      title: 'Elite Analytics Dashboard UI',
      description: 'Performance-tuned fintech UI showcasing fluid responsive charts and metrics blocks.',
      overview: 'An absolute top-shelf analytical fintech workspace designed to deliver crisp telemetry feeds. It brings complex relational data streams to life using high-contrast color arrays, custom chart overlays showing real-time transaction pings, adjustable grid columns for multi-screen developers, and optimized rendering to guarantee 120 FPS navigation.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      image: dashboardImg,
      demoUrl: 'https://github.com/Zubair-eng-web',
      githubUrl: 'https://github.com/Zubair-eng-web',
      category: 'design',
      featured: true,
      metrics: 'Perfect 100/100 Core Web Vitals score'
    },
    {
      id: 'fullstack-portal',
      title: 'Enterprise Full Stack Web App',
      description: 'Structured web platform with secure Node endpoints and persistent MongoDB models.',
      overview: 'This is a secure portal engineered to solve robust data caching and user permissions. It connects a fluid React dashboard layout directly to a Express.js backend. Features fully-functional schema models in MongoDB, responsive form processing, tokenized endpoint safeguards, and granular CRUD workflows managed at the level of specific user access levels.',
      tech: ['Node.js', 'Express', 'MongoDB', 'React', 'TypeScript'],
      image: fullstackImg,
      demoUrl: 'https://github.com/Zubair-eng-web',
      githubUrl: 'https://github.com/Zubair-eng-web',
      category: 'fullstack',
      featured: true,
      metrics: 'Secured via standard validation protocols'
    },
    {
      id: 'portfolio-v1',
      title: 'Personal Glassmorphism Portfolio',
      description: 'A luxurious interactive visual workspace, featuring custom micro-animations.',
      overview: 'This is Zubair\'s personal high-end website, fully engineered to serve as an interactive developer card for agency recruiters. Styled utilizing complex CSS glass filters, sliding responsive side sections, smooth parallax scroll indicators, and lightweight static compilation to secure immediate loaded access on normal mobile browsers.',
      tech: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
      image: portfolioImg,
      demoUrl: 'https://github.com/Zubair-eng-web',
      githubUrl: 'https://github.com/Zubair-eng-web',
      category: 'fullstack',
      featured: false,
      metrics: 'Custom serverless integration'
    }
  ];

  const filteredProjects = projects.filter((proj) => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  return (
    <section id="projects" className="py-24 bg-[#060a16] relative overflow-hidden">
      {/* Light highlights */}
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-[#06b6d4] uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Curative Visual Works
            </span>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Featured Case Studies
            </h2>
          </div>

          {/* Dynamic Filters */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-white/5 border border-white/10 rounded-2xl w-fit" id="projects-filter-bar">
            {(['all', 'frontend', 'backend', 'fullstack'] as const).map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium tracking-wide transition-all uppercase font-mono ${
                  filter === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col h-full rounded-3xl bg-[#090e1a] border border-white/10 overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.3)] hover:border-cyan-500/30 transition-all duration-300"
              >
                {/* Visual Thumbnail Frame */}
                <div className="aspect-[16/10] overflow-hidden relative bg-[#030712] border-b border-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-transparent opacity-60" />

                  {/* Quick-action hovering trigger */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-15 bg-[#030712]/40 backdrop-blur-[2px]">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open case study for ${project.title}`}
                      className="px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    >
                      <Eye className="w-4 h-4" /> Analyse Case Study
                    </button>
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#06b6d4]">
                      {project.category} Core
                    </span>
                    <h3 className="text-xl font-medium tracking-tight text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Row */}
                  <div className="mt-6 pt-5 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 text-[9px] font-mono text-gray-300 uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono font-medium">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                      >
                        Live Preview <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                      >
                        Code <Github className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Modal System */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4" id="case-study-modal">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-[#030712]/90 backdrop-blur-sm"
              id="modal-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#090e1a] border border-white/10 shadow-2xl overflow-hidden z-20"
              id="modal-container"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-white z-20 transition-all"
                id="modal-close-btn"
                aria-label="Close case study modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header Image */}
              <div className="aspect-[16/9] bg-black overflow-hidden relative">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 font-mono text-[9px] tracking-wider uppercase">
                    {activeProject.category} Core Case Study
                  </span>
                  <h3 id="modal-title" className="text-2xl md:text-3xl font-semibold text-white mt-2">
                    {activeProject.title}
                  </h3>
                </div>
              </div>

              {/* Main Info */}
              <div className="p-6 md:p-8 space-y-6 max-h-[50vh] overflow-y-auto">
                <div>
                  <h4 className="font-mono text-[10px] tracking-widest text-cyan-400 uppercase mb-2">Project Brief</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {activeProject.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                  <div>
                    <h4 className="font-mono text-[10px] tracking-widest text-[#9ca3af] uppercase mb-2">Technical Core</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span key={t} className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-white">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] tracking-widest text-[#9ca3af] uppercase mb-2">Deployment Impact</h4>
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded bg-cyan-400/10 text-cyan-400">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs text-cyan-400 font-mono font-medium">
                        {activeProject.metrics}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Links */}
              <div className="p-6 bg-[#030712] border-t border-white/10 flex items-center justify-end gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs flex items-center gap-1.5 transition-all"
                >
                  <Github className="w-4 h-4" /> Source Code
                </a>
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs flex items-center gap-1.5 hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md shadow-cyan-500/10"
                >
                  <ExternalLink className="w-4 h-4" /> View Live Demo
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
