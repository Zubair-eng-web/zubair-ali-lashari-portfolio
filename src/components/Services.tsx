import { motion } from 'motion/react';
import { Layers, Server, Cpu, Smartphone, Palette, CheckCircle2, DollarSign, Calendar } from 'lucide-react';
import { Service } from '../types';

export default function Services() {
  const services: Service[] = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      description: 'Stunning pixel-perfect user interfaces engineered in React/Next.js with focus on sub-second load times and fluid motion interactions.',
      icon: 'Layers',
      features: [
        'React state & context pipelines',
        'Next.js SSR/ISR pre-rendering',
        'Framer Motion layout animations',
        'Interactive charts & data grids'
      ],
      deliveryTime: '5 - 10 Days',
      priceEstimate: '$450 - $1,200'
    },
    {
      id: 'backend',
      title: 'Backend Development',
      description: 'Robust server-side logic, secure Express API routing systems, tokenized authentication schemes, and robust MongoDB integrations.',
      icon: 'Server',
      features: [
        'Secure RESTful backend logs',
        'Scalable MongoDB database clusters',
        'Cookie authentication with JWT',
        'Data serialization & sanitization'
      ],
      deliveryTime: '7 - 14 Days',
      priceEstimate: '$600 - $1,800'
    },
    {
      id: 'fullstack',
      title: 'Full Stack Development',
      description: 'End-to-end cloud applications from visual component design definitions right through to stable backend schemas and server configurations.',
      icon: 'Cpu',
      features: [
        'Fully-responsive Web Apps',
        'Custom admin dashboards',
        'Live data streaming systems',
        'Payment gateway integrations'
      ],
      deliveryTime: '14 - 30 Days',
      priceEstimate: '$1,200 - $3,500'
    },
    {
      id: 'responsive',
      title: 'Responsive Website Design',
      description: 'Mobile-first layout structures custom-styled via fluid Tailwind columns that display flawlessly across phones, tablets, and wide screens.',
      icon: 'Smartphone',
      features: [
        'Fluid mobile breakpoint flexbox',
        'Pristine fluid typography specs',
        'Lightweight non-flicker assets',
        'Cross-platform browser compliance'
      ],
      deliveryTime: '3 - 7 Days',
      priceEstimate: '$250 - $650'
    },
    {
      id: 'uiux',
      title: 'UI/UX Implementation',
      description: 'Converting modular design prototypes from Figma into functional coded templates. Pure structural logic matching the exact intent.',
      icon: 'Palette',
      features: [
        'Figma to clean React conversions',
        'Precision layout alignment',
        'Micro-interactions & transitions',
        'Consistent brand style themes'
      ],
      deliveryTime: '4 - 8 Days',
      priceEstimate: '$350 - $800'
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return <Layers className="w-6 h-6 text-cyan-400" />;
      case 'Server':
        return <Server className="w-6 h-6 text-violet-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-blue-400" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-amber-400" />;
      default:
        return <Layers className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#030712] relative overflow-hidden">
      {/* Visual lighting grids */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-gradient-to-tr from-cyan-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-[#06b6d4] uppercase mb-4"
          >
            Capabilities & Packages
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4"
          >
            Services Portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-2xl text-sm md:text-base"
          >
            Premium, reliable web development packages customized around your project KPIs. Available for agency outsourcing and contract jobs.
          </motion.p>
        </div>

        {/* Services Bento/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {services.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-3xl bg-gradient-to-tr from-white/[0.03] to-white/5 border border-white/10 p-8 flex flex-col justify-between hover:border-cyan-500/30 hover:bg-white/[0.06] transition-all duration-300"
            >
              <div>
                {/* Image/Icon holder */}
                <div className="w-12 h-12 rounded-2xl bg-[#0a0f1d] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  {getIcon(srv.icon)}
                </div>

                <h3 className="text-xl font-medium tracking-tight text-white mb-3">
                  {srv.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed mb-6">
                  {srv.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2.5 mb-8">
                  {srv.features.map((feat) => (
                    <li key={feat} className="flex items-center space-x-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-[#06b6d4] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Delivery and Cost bar */}
              <div className="pt-6 border-t border-white/5 flex items-center justify-between font-mono text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  <span>{srv.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-0.5 text-white font-medium">
                  <DollarSign className="w-3.5 h-3.5 text-[#06b6d4]" />
                  <span>{srv.priceEstimate}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
