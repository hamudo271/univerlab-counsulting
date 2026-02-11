import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    }
  }
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const cases = [
    {
      id: "01",
      client: "A Manufacturing",
      title: "Market Expansion Strategy",
      category: "Strategy",
      result: "Revenue 3.2x Growth",
      desc: "수익 구조 개선 및 신규 사업 확장 로드맵",
      tags: ["Business Audit", "New Biz", "Revenue Model"],
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000"
    },
    {
      id: "02",
      client: "B Retail Group",
      title: "Cost Structure Optimization",
      category: "Performance",
      result: "OP Margin 28%↑",
      desc: "비효율 제거 및 프로세스 혁신 (PI)",
      tags: ["Process Innovation", "Cost Cut", "KPI Setup"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000"
    },
    {
      id: "03",
      client: "C Tech Startup",
      title: "Series A Fundraising",
      category: "Innovation",
      result: "Investment $4M Secured",
      desc: "BM 재설계 및 IR 스토리라인 개발",
      tags: ["IR Consulting", "BM Pivot", "Fundraising"],
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=2000"
    },
    {
      id: "04",
      client: "D Franchise",
      title: "Organizational Restructuring",
      category: "HR",
      result: "Retention Rate 85%",
      desc: "평가/보상 시스템 및 조직문화 혁신",
      tags: ["HR System", "Culture", "Reward Design"],
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000"
    },
    {
      id: "05",
      client: "E Medical Group",
      title: "Franchise Scale-up",
      category: "Strategy",
      result: "2.1x Sales Growth",
      desc: "다점포 확장 전략 및 운영 표준화",
      tags: ["Operation", "Franchise", "Growth Strategy"],
      image: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=2000"
    },
    {
      id: "06",
      client: "F Service Corp",
      title: "Productivity Innovation",
      category: "Performance",
      result: "Productivity 45%↑",
      desc: "업무 프로세스 표준화 및 성과 개선",
      tags: ["SOP", "Performance", "Efficiency"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2000"
    },
  ];

  const categories = ['All', 'Strategy', 'Performance', 'Innovation', 'HR'];
  const filtered = filter === 'All' ? cases : cases.filter(c => c.category === filter);

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent-primary selection:text-white">
      {/* -------------------------------------------------------------------------- */
      /*                               HERO SECTION                                 */
      /* -------------------------------------------------------------------------- */}
      <section className="relative pt-48 pb-32 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-7xl"
          >
            <motion.h1 variants={fadeInUp} className="text-7xl md:text-[9rem] font-black tracking-tighter mb-12 leading-[0.9]">
              PROVEN <br />
              <span className="text-white/30 font-serif italic">PERFORMANCE.</span>
            </motion.h1>

            <div className="flex flex-col md:flex-row gap-8 md:gap-24 items-start border-t border-white/20 pt-12">
              <motion.p variants={fadeInUp} className="text-sm font-bold tracking-[0.2em] uppercase text-accent-primary max-w-[200px]">
                The Archives
              </motion.p>
              <motion.p variants={fadeInUp} className="text-2xl md:text-3xl font-light leading-relaxed max-w-3xl text-white/80">
                유니버랩의 모든 프로젝트는<br />
                <span className="text-white font-serif italic">"기록 가능한 성과"</span>를 목표로 합니다.<br />
                우리가 만들어낸 변화의 기록들입니다.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             FILTER & GRID                                  */
      /* -------------------------------------------------------------------------- */}
      <section className="relative py-32 bg-[#0A0A0A]">
        <div className="container mx-auto px-6 md:px-12 relative z-10">

          {/* Minimalist Filter */}
          <div className="flex items-center gap-8 mb-20 overflow-x-auto pb-4 scrollbar-hide">
            <Filter size={16} className="text-white/30" />
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`text-sm font-bold tracking-widest uppercase transition-all duration-300 relative ${filter === item ? 'text-white' : 'text-white/30 hover:text-white/60'
                  }`}
              >
                {item}
                {filter === item && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-2 left-0 w-full h-px bg-accent-primary"
                  />
                )}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode='popLayout'>
              {filtered.map((c) => (
                <motion.div
                  layout
                  key={c.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-[#0F0F0F] border border-white/5 hover:border-accent-primary/50 transition-all duration-500 overflow-hidden min-h-[400px] flex flex-col justify-between p-10 hover:bg-[#141414]"
                >
                  {/* Hover Image Background (Blurred & Transparent) - Added */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none">
                    <img src={c.image} alt={c.title} className="w-full h-full object-cover blur-sm scale-110 group-hover:scale-100 transition-transform duration-[2s]" />
                    <div className="absolute inset-0 bg-[#050505]/40" />
                  </div>

                  {/* Hover Glow Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/0 to-accent-primary/0 group-hover:from-accent-primary/5 group-hover:to-transparent transition-all duration-700 pointer-events-none" />

                  {/* Top: Category & ID */}
                  <div className="flex justify-between items-start relative z-10">
                    <span className="text-xs font-bold tracking-widest uppercase text-white/40 group-hover:text-accent-primary transition-colors">
                      {c.category}
                    </span>
                    <span className="font-serif italic text-2xl text-white/20 group-hover:text-white/40 transition-colors">
                      {c.id}
                    </span>
                  </div>

                  {/* Middle: Title & Client */}
                  <div className="relative z-10 my-auto">
                    <h3 className="text-3xl font-serif text-white mb-2 leading-tight group-hover:translate-x-2 transition-transform duration-500">
                      {c.title}
                    </h3>
                    <p className="text-sm font-bold uppercase tracking-wider text-white/40 mb-6">
                      {c.client}
                    </p>
                    <div className="h-px w-12 bg-white/20 group-hover:w-full group-hover:bg-accent-primary transition-all duration-700 delay-100" />
                  </div>

                  {/* Bottom: Result & Tags (Reveal on Hover) */}
                  <div className="relative z-10 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="mb-6">
                      <p className="text-lg text-white/80 font-medium mb-2">
                        {c.result}
                      </p>
                      <p className="text-sm text-white/40 line-clamp-2 leading-relaxed">
                        {c.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 transform translate-y-4 group-hover:translate-y-0">
                      {c.tags.map((tag, t) => (
                        <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-white/30 border border-white/10 px-2 py-1 rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="absolute bottom-0 right-0 p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <ArrowUpRight className="text-accent-primary" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>


    </div>
  );
};

export default Portfolio;
