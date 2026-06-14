import { useState } from 'react';
import { motion } from 'motion/react';
import { Layout, Server, Wrench, HelpCircle } from 'lucide-react';
import { SkillGroup } from '../types';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; info: string } | null>({
    name: 'Next.js',
    info: 'Zubair uses Next.js to deploy industry-grade static generated and server-side rendered projects. Optimized for speed, core-web vitals, and image delivery.'
  });

  const skillGroups: SkillGroup[] = [
    {
      category: 'Frontend',
      items: [
        { name: 'React', level: 95, info: 'Component-driven workflows, hooks state management, custom contextual routing, and heavy rendering optimization.' },
        { name: 'Next.js', level: 90, info: 'SEO architecture, pre-rendering modes (ISR, SSR), dynamic API routes proxying, and performance-tuned layout routing.' },
        { name: 'TypeScript', level: 85, info: 'Type-safe state pipelines, custom interfaces, interface parameters, and static compiled safety guards.' },
        { name: 'Tailwind CSS', level: 95, info: 'Advanced custom themes, modular structural styles, absolute mobile responsiveness, and fluid flexbox grids.' },
        { name: 'JavaScript', level: 92, info: 'Asynchronous event models, DOM processing, closure scopes, dynamic arrays, and custom fetch integrations.' },
        { name: 'HTML', level: 98, info: 'Strict semantic tagging, accessibility considerations, layout scaffolding, and SEO-conforming headings hierarchy.' },
        { name: 'CSS', level: 92, info: 'Custom animation parameters, layout alignments, pseudo-selectors, responsive canvas framing, and variables mapping.' }
      ]
    },
    {
      category: 'Backend',
      items: [
        { name: 'Node.js', level: 85, info: 'Server runtime environments, heavy modular file integrations, environment configurations, and cluster utilities.' },
        { name: 'Express.js', level: 88, info: 'Secure routing filters, middleware setups, proxy routes implementation, express flow variables, and error safety.' },
        { name: 'MongoDB', level: 80, info: 'Document storage, cluster persistence, strict aggregation querying, Mongoose structural validation, and index optimization.' }
      ]
    },
    {
      category: 'Tools',
      items: [
        { name: 'Git', level: 90, info: 'Branching management, conflict resolutions, safe commit logs, and repository sync operations.' },
        { name: 'GitHub', level: 92, info: 'Project collaborative version logs, custom remote integration setups, tracking actions, and package distributions.' },
        { name: 'VS Code', level: 95, info: 'Tailored environment scripts, debugging, workspace workspaces, extensions synchronization, and fast terminal tools.' }
      ]
    }
  ];

  const getIcon = (category: string) => {
    switch (category) {
      case 'Frontend':
        return <Layout className="w-5 h-5 text-cyan-400" />;
      case 'Backend':
        return <Server className="w-5 h-5 text-violet-400" />;
      case 'Tools':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#030712]">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[350px] h-[350px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-violet-400 uppercase mb-4"
          >
            Capabilities Spectrum
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4"
          >
            Tech Stack Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-2xl text-sm md:text-base"
          >
            Dynamic toolkits tailored to resolve business problems, from fluid UI visual components to secure database integrations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Columns - Skills Feed */}
          <div className="lg:col-span-8 space-y-8">
            {skillGroups.map((group, groupIdx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:border-white/15 transition-all duration-300"
              >
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/5">
                  {getIcon(group.category)}
                  <h3 className="text-lg font-medium tracking-tight text-white">
                    {group.category} Stack
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      onClick={() => setSelectedSkill({ name: skill.name, info: skill.info || '' })}
                      className="cursor-pointer group flex flex-col space-y-2 p-3 rounded-xl hover:bg-white/[0.03] transition-all duration-300 relative border border-transparent hover:border-white/5"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-cyan-400/80 group-hover:text-cyan-400 transition-colors">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                          className={`h-full bg-gradient-to-r ${
                            group.category === 'Frontend'
                              ? 'from-cyan-400 to-blue-500'
                              : group.category === 'Backend'
                              ? 'from-violet-500 to-purple-600'
                              : 'from-amber-400 to-orange-500'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column - Skill Detail Telemetry Feed */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md shadow-2xl relative overflow-hidden"
              id="skill-details-panel"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-violet-400/10 rounded-full blur-2xl pointer-events-none" />

              <h4 className="font-mono text-[10px] tracking-widest text-[#9ca3af] uppercase mb-4">
                Selected Node Analysis
              </h4>

              {selectedSkill ? (
                <div className="space-y-6" id="selected-skill-feed">
                  <div>
                    <span className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                      {selectedSkill.name}
                    </span>
                    <div className="h-[1px] w-full bg-gradient-to-r from-cyan-500/20 to-transparent mt-3" />
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed min-h-[100px]">
                    {selectedSkill.info}
                  </p>

                  <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-start space-x-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 animate-pulse" />
                    <p className="text-xs text-cyan-400/80 leading-relaxed font-mono">
                      Click any technology node to explore its advanced workflow details and deployment credentials.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center text-gray-400">
                  <span className="text-sm">Click a skill card to view its telemetry metrics.</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
