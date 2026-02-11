import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';
import TextReveal from '../components/common/TextReveal';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const Contact = () => {
  // Scroll to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent-primary selection:text-white relative overflow-hidden flex flex-col justify-center">
      {/* Ambient Background Glows (Subtle Gold/White) */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none opacity-40" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-accent-primary/10 rounded-full blur-[150px] pointer-events-none opacity-30" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 py-32 md:py-40">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-32">

          {/* Left: Information (Concierge Style) */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeInUp}
            className="flex-1 lg:max-w-xl"
          >
            <div className="mb-20">
              <span className="text-accent-primary font-bold tracking-[0.2em] uppercase text-xs block mb-6">Private Concierge</span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.9]">
                INITIATE<br />
                <span className="text-white/30 font-serif italic">DIALOGUE.</span>
              </h1>
              <div className="w-16 h-px bg-white/20 mb-10" />
              <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light">
                경영의 난제는 기밀과 신뢰를 요합니다.<br />
                귀사의 고민을 가장 안전하고 전문적인 방식으로 다루겠습니다.
              </p>
            </div>

            <div className="space-y-12">
              {[
                { label: "Direct Line", value: "010-2339-9321", desc: "Mon-Fri, 10:00 - 19:00" },
                { label: "Secure Mail", value: "contact@univerlab.co.kr", desc: "Encrypted & Confidential" },
                { label: "Headquarters", value: "Seoul, Seongdong-gu", desc: "Ttukseom-ro 13-gil 38, KT&G Sangsang Planet 6F" }
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-xs font-bold tracking-widest text-white/30 uppercase mb-2">{item.label}</p>
                  <p className="text-2xl font-serif text-white mb-1">{item.value}</p>
                  <p className="text-sm text-white/40">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Minimalist Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex-1"
          >
            <form className="space-y-12 border-l border-white/10 pl-0 lg:pl-20">
              <div className="space-y-8">
                <div className="group">
                  <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-4 group-focus-within:text-accent-primary transition-colors">Client Info</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-accent-primary focus:outline-none transition-colors font-serif" />
                    <input type="text" placeholder="Company / Position" className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-accent-primary focus:outline-none transition-colors font-serif" />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-4 group-focus-within:text-accent-primary transition-colors">Contact Details</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-accent-primary focus:outline-none transition-colors font-serif" />
                    <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-accent-primary focus:outline-none transition-colors font-serif" />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-xs font-bold tracking-widest text-white/40 uppercase mb-4 group-focus-within:text-accent-primary transition-colors">Inquiry Context</label>
                  <textarea rows="4" placeholder="Briefly describe your challenge or requirement..." className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-accent-primary focus:outline-none transition-colors font-serif resize-none" />
                </div>
              </div>

              <div className="pt-8">
                <button type="button" className="group flex items-center gap-6 text-2xl font-black text-white hover:text-accent-primary transition-colors">
                  SEND REQUEST
                  <span className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent-primary group-hover:border-accent-primary transition-all duration-300">
                    <ArrowRight className="group-hover:-rotate-45 transition-transform duration-300" size={24} />
                  </span>
                </button>
                <p className="mt-6 text-xs text-white/30 max-w-sm leading-relaxed">
                  * 귀하의 문의 내용은 SSL 암호화되어 전송되며, 유니버랩의 엄격한 보안 정책에 따라 관리됩니다.
                </p>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
