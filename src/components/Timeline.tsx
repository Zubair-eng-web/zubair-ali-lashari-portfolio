import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Code2, Rocket, Calendar, CheckCircle } from 'lucide-react';
import { TimelineItem } from '../types';

export default function Timeline() {
  const roadmap: TimelineItem[] = [
    {
      id: 'phase1',
      year: '2023 - 2024',
      title: 'Learning Web Development Foundations',
      subtitle: 'Self-Directed Core Engineering Academy',
      description: 'Mastered standard web constructs, centering semantic layout trees, responsive styling systems, vanilla compilation scopes, ES6 asynchronous operations, and DOM manipulation mechanisms.',
      tags: ['HTML5', 'CSS3 Spec', 'JavaScript ES6', 'Sleek Layouts'],
      completed: true
    },
    {
      id: 'phase2',
      year: '2024',
      title: 'Building Real Production-Grade Projects',
      subtitle: 'Component Architecture & State Frameworks',
      description: 'Pivoted to React modular system setups. Built multiple clones, designed and cached custom state structures, integrated API response handlers, and deployed lightweight bundles directly onto cloud networks.',
      tags: ['React', 'TypeScript', 'Responsive Breakpoints', 'GitHub Actions'],
      completed: true
    },
    {
      id: 'phase3',
      year: '2024 - 2025',
      title: 'Full Stack Integration & Database Setup',
      subtitle: 'Establishing Robust Backend & Persistence Structures',
      description: 'Connected frontend layouts to Express endpoints and MongoDB schemas. Configured cookie safeguards, error filters, complex query arrays, and verified scalable database connections.',
      tags: ['Node.js', 'Express', 'MongoDB Schema', 'JWT Security'],
      completed: true
    },
    {
      id: 'phase4',
      year: '2025 - 2026',
      title: 'Freelance & Remote Job Readiness',
      subtitle: 'Optimizing Delivery Workflows for Client Excellence',
      description: 'Refined personal portfolio and client-facing packages. Optimized Core Web Vitals, completed Fiverr/Upwork onboarding checklists, and available for contracts or full-time remote developer positions.',
      tags: ['Portfolio Website', 'SEO Structuring', 'Client Support Ready', 'Deployments'],
      completed: true
    }
  ];

  const getIcon = (id: string) => {
    switch (id) {
      case 'phase1':
        return <GraduationCap className="w-5 h-5 text-cyan-400" />;
      case 'phase2':
        return <Code2 className="w-5 h-5 text-violet-400" />;
      case 'phase3':
        return <Briefcase className="w-5 h-5 text-emerald-400" />;
      case 'phase4':
        return <Rocket className="w-5 h-5 text-blue-400" />;
      default:
        return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="experience" className="py-24 bg-[#060a16] relative overflow-hidden">
      {/* Subtle layout grids */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-[#06b6d4] uppercase mb-4"
          >
            Evolution Path
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4"
          >
            Experience Timeline
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-xl text-sm md:text-base text-center"
          >
            A cohesive record of learning core mechanics, deploying real platforms, and preparing for remote agency workloads.
          </motion.p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l border-white/10 pl-8 ml-4 md:ml-8 space-y-12">
          {roadmap.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative relative-timeline-card group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[45px] top-1.5 w-8 h-8 rounded-xl bg-[#090e1a] border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:bg-[#030712] transition-colors duration-300">
                {getIcon(item.id)}
              </div>

              {/* Main Card */}
              <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/15 backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:bg-white/[0.07] transition-all duration-300 relative">
                
                {/* Ribbon Tag */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <span className="flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-400 uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 text-[#06b6d4]" />
                    {item.year}
                  </span>
                  
                  {item.completed && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/10 text-[10px] text-emerald-400 font-mono tracking-wide uppercase">
                      <CheckCircle className="w-3 h-3" /> Fully Prepared
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-medium tracking-tight text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-xs text-slate-500 mb-4 font-sans italic">
                  {item.subtitle}
                </p>

                <p className="text-xs md:text-sm text-gray-400 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Tags bottom list */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded bg-[#030712] border border-white/5 text-[9px] font-mono text-gray-400 uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
