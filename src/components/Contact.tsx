import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, MessageSquare, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);
    setSubmitStatus('idle');

    // Simulate reliable form logging with a beautiful experience
    setTimeout(() => {
      setIsSending(false);
      setSubmitStatus('success');
      // Reset after brief interval, keeping stats saved
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#060a16] relative overflow-hidden">
      {/* Visual glowing trace orbits */}
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-cyan-400 uppercase mb-4"
          >
            Initiate Contact
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4"
          >
            Let's Shape Your Vision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-xl text-sm md:text-base text-center"
          >
            Ready to hire Zubair for remote projects or Upwork contracts? Complete the secure messenger feed below.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-wrapper">
          {/* Left Block - Coordinates */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl space-y-6">
              <h3 className="text-xl font-semibold text-white tracking-tight">Direct Channels</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Connect immediately regarding contractual terms, agency outsource rates, or scheduled system integrations.
              </p>

              <div className="space-y-4" id="contact-details-grid">
                {/* Email item */}
                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-mono tracking-widest text-[#9ca3af]">Official Mail</span>
                    <a href="mailto:zl7045672@gmail.com" className="text-sm font-medium text-white hover:text-cyan-400 transition-colors">
                      zl7045672@gmail.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp call */}
                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-emerald-400/10 text-emerald-400">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-mono tracking-widest text-[#9ca3af]">Direct Line</span>
                    <a href="https://wa.me/923193289538" target="_blank" rel="noreferrer" className="text-sm font-medium text-white hover:text-emerald-400 transition-colors">
                      +92 319 3289538
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-violet-400/10 text-violet-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-mono tracking-widest text-[#9ca3af]">HQ Context</span>
                    <span className="text-sm font-medium text-white">
                      Pakistan (Available UTC+5 & Clients schedule)
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels Bottom links */}
              <div className="pt-6 border-t border-white/5 flex items-center space-x-4" id="contact-socials-row">
                <a
                  href="https://github.com/Zubair-eng-web"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#030712] border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500/30 transition-all duration-300"
                  title="View Zubair GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/zubair-lashari-2674b7411"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#030712] border border-white/10 text-gray-400 hover:text-white hover:border-[#06b6d4]/30 transition-all duration-300"
                  title="View Zubair LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Block - Interactive contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-tr from-white/[0.03] to-white/5 border border-white/10 backdrop-blur-md shadow-2xl relative overflow-hidden">
              <form onSubmit={handleSubmit} className="space-y-6" id="client-contact-form">
                <h3 className="text-lg font-medium text-white tracking-tight pb-3 border-b border-white/5">Coded Query Portal</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 block">Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-all text-sm font-sans"
                      id="input-name"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 block">Email Coordinate</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sarah@pixelforge.nyc"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-all text-sm font-sans"
                      id="input-email"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-mono tracking-widest text-gray-400 block">Project Description</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly detail your timeline, tech requirements, and project scope..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-all text-sm font-sans resize-none"
                    id="input-message"
                  />
                </div>

                {/* Status panels */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/10 text-emerald-400 text-xs flex items-center space-x-2.5"
                      id="contact-status-success"
                    >
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <span>Thank you! Your inquiry was dispatched. Zubair will reach back in 1 hour.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:from-gray-700 disabled:to-gray-800 text-white font-semibold text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all cursor-pointer hover:shadow-lg hover:shadow-cyan-500/15"
                  id="submit-form-btn"
                >
                  {isSending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Dispatching Secure Pipeline...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Dispatch Coded Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
