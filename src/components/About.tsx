import { motion } from 'motion/react';
import { Shield, Zap, Sparkles, Award, ArrowUpRight } from 'lucide-react';
import avatarImg from '../assets/images/profile_avatar_1781458103632.jpg';

export default function About() {
  const stats = [
    { label: 'Completed Projects', value: '45+', desc: 'Across 5+ global platforms' },
    { label: 'Design Satisfaction', value: '100%', desc: 'Impeccable client feedback' },
    { label: 'Responsive Rate', value: '1Hr', desc: 'Fast client updates guaranteed' },
    { label: 'Availability', value: 'Remote', desc: 'Ready for full-time or contract' },
  ];

  const valueProps = [
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: 'Performance First',
      description: 'Optimized web cores featuring sub-second load times, dynamic data fetching, and zero clutter code foundations.'
    },
    {
      icon: <Shield className="w-5 h-5 text-violet-400" />,
      title: 'Scalable Architecture',
      description: 'Sleek databases integrated with reliable Node/Express endpoints designed to grow with your project requirements.'
    },
    {
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      title: 'Aesthetic Focus',
      description: 'Beautiful typography, intuitive layouts, responsive mobile frames, and clean interactive motion frameworks.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Light glow effects */}
      <div className="absolute top-1/4 -left-40 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-cyan-400 uppercase mb-4"
          >
            <Award className="w-3.5 h-3.5" /> Professional Odyssey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4"
          >
            Behind the Crafted Screen
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-2xl text-base md:text-lg"
          >
            I engineer web experiences where aesthetics meet robust logic, delivering products that elevate brands and engage audiences across different formats.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Avatar side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Spinning gradient border */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-500 opacity-75 blur-md group-hover:opacity-100 transition duration-500 group-hover:duration-200"></div>
              
              {/* Main Avatar Card */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden bg-[#0a0f1d] border border-white/10">
                <img
                  src={avatarImg}
                  alt="Zubair Ali Lashari Profile Graphic"
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  id="about-avatar-img"
                />
                
                {/* Decorative floating widget */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#030712]/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium text-sm">Zubair Ali Lashari</p>
                    <p className="text-xs text-cyan-400 font-mono">Full Stack Engineer</p>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" title="Available for Remote Contracts" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative / Goals Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-white">
              Hi, I'm Zubair Ali Lashari
            </h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              My path in Web Development is centered around bringing designs to life through clean architecture and intuitive user workflows. As a dedicated Full-Stack developer, I bridge the visual precision of React and Next.js interfaces with the robust operations of backend engines.
            </p>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              My career objective is to provide elite, business-critical digital applications for agency clients, tech startups, and freelancing platforms. When you choose to partner with me, you are securing a product focusing on SEO rankings, accessibility, smooth user interactions, and robust data security.
            </p>

            <div className="border-t border-white/10 pt-6">
              <h4 className="text-white/80 font-mono text-sm uppercase tracking-wider mb-4">Core Principles of My Work</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {valueProps.map((val, idx) => (
                  <div key={idx} className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2">
                      {val.icon}
                      <span className="text-white text-sm font-medium">{val.title}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" id="about-stats-container">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:border-cyan-500/30 hover:bg-white/[0.08] transition duration-300 group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-3xl md:text-4xl font-semibold tracking-tight text-white font-sans group-hover:text-cyan-400 transitionduration-300">
                  {stat.value}
                </span>
                <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 transition-colors duration-300" />
              </div>
              <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                {stat.label}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
