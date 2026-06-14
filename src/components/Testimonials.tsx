import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, MessageSquareCode, ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const list: Testimonial[] = [
    {
      id: 'testimonial-1',
      name: 'Sarah Jenkins',
      role: 'Creative Director',
      company: 'PixelForge Agency NYC',
      content: 'Zubair delivered our React portal ahead of schedule. The glassmorphic attention to detail and standard layout fluidity surpassed our strict designer expectations. Will immediately hire for next sprint.',
      rating: 5,
      avatarSeed: 'sarah'
    },
    {
      id: 'testimonial-2',
      name: 'Klaus Müller',
      role: 'Founding Partner',
      company: 'SinnTech Solutions Berlin',
      content: 'I needed a fast, beautifully functioning full stack web application connectable to MongoDB. Zubair engineered flawless endpoints and guided us through API secrets configuration with pure ease.',
      rating: 5,
      avatarSeed: 'klaus'
    },
    {
      id: 'testimonial-3',
      name: 'Michael Chen',
      role: 'Technical Lead',
      company: 'Vanguard Trading Toronto',
      content: 'Our landing pages had performance issues. Zubair did a complete Next.js rewrite, configuring modern hydration and server-side image scaling. Load times fell from 4s to 0.7s!',
      rating: 5,
      avatarSeed: 'michael'
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  // Auto sliding
  useEffect(() => {
    const timer = setInterval(handleNext, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-[#030712] relative overflow-hidden">
      {/* Mesh lines */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-violet-400 uppercase mb-4"
          >
            Client Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4"
          >
            Endorsed by Tech Creators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-lg text-sm md:text-base"
          >
            See how Zubair transforms complex product layouts into client success stories on global freelance marketplaces.
          </motion.p>
        </div>

        {/* Carousel Deck */}
        <div className="relative min-h-[380px] md:min-h-[320px] flex items-center justify-center" id="testimonial-deck">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.4 }}
              className="w-full p-8 md:p-12 rounded-3xl bg-gradient-to-br from-white/[0.03] to-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden shadow-2xl"
            >
              {/* Giant floating Quote Icon */}
              <Quote className="absolute top-6 right-6 w-20 h-20 text-white/5 rotate-12 pointer-events-none" />

              <div className="flex flex-col space-y-6">
                {/* Rating Stars */}
                <div className="flex space-x-1" id="testimonial-stars">
                  {Array.from({ length: list[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Narrative */}
                <blockquote className="text-base md:text-lg text-gray-200 leading-relaxed font-sans font-medium italic">
                  "{list[activeIndex].content}"
                </blockquote>

                {/* Reviwer Bio info */}
                <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 p-[1px] flex-shrink-0">
                    <img
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${list[activeIndex].avatarSeed}`}
                      alt={list[activeIndex].name}
                      className="w-full h-full rounded-full object-cover bg-[#090e1a]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{list[activeIndex].name}</h4>
                    <p className="text-xs text-cyan-400 font-mono">
                      {list[activeIndex].role} <span className="text-gray-500 font-sans">•</span> {list[activeIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls Switcher */}
        <div className="flex items-center justify-between mt-8">
          {/* Progress dots */}
          <div className="flex space-x-1.5">
            {list.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i ? 'w-8 bg-cyan-400' : 'w-2 bg-white/10 hover:bg-white/20'
                }`}
                title={`View testimonial ${i + 1}`}
                aria-label={`View testimonial ${i + 1}`}
                aria-pressed={activeIndex === i}
              />
            ))}
          </div>

          {/* Nav arrows */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white transition-all hover:scale-105"
              id="testi-prev-btn"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white transition-all hover:scale-105 shadow-md shadow-cyan-500/10"
              id="testi-next-btn"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
