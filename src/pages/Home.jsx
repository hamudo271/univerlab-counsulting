import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown, Check, ChevronRight, Play, Quote, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import TextReveal from '../components/common/TextReveal';

/* -------------------------------------------------------------------------- */
/*                                 UTILS                                      */
/* -------------------------------------------------------------------------- */
const FadeInUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* -------------------------------------------------------------------------- */
/*                               HERO SECTION                                 */
/* -------------------------------------------------------------------------- */
const HeroSection = () => (
  <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505] text-white">
    {/* Cinematic Background */}
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#050505] z-10" />
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 15, ease: "easeOut" }}
        className="w-full h-full bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop')] bg-cover bg-center opacity-40 saturate-0"
      />
    </div>

    <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="flex items-center gap-4 mb-10"
      >
        <span className="h-[1px] w-8 bg-white/30" />
        <span className="text-white/80 text-[11px] tracking-[0.4em] font-bold uppercase">Univerlab Media</span>
        <span className="h-[1px] w-8 bg-white/30" />
      </motion.div>

      <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black leading-[0.9] tracking-tighter mb-12">
        <TextReveal delay={0.2}><span className="text-white">MANAGEMENT</span></TextReveal>
        <TextReveal delay={0.4}><span className="text-white/30 font-serif italic">IS SCIENCE.</span></TextReveal>
      </h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="text-white/60 text-lg md:text-xl font-light max-w-2xl leading-relaxed mb-16"
      >
        경영은 감이 아닙니다. 데이터와 전략입니다.<br className="hidden md:block" />
        기업의 불확실성을 통제 가능한 성과로 바꿉니다.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <Link to="/contact" className="group relative inline-flex items-center gap-4 px-8 py-4 border border-white/20 hover:border-accent-primary bg-white/5 backdrop-blur-sm rounded-full font-bold text-sm tracking-widest uppercase transition-all hover:bg-white/10">
          <span className="relative z-10 flex items-center gap-2 text-white group-hover:text-accent-primary transition-colors">
            Request Audit <ChevronRight size={16} />
          </span>
        </Link>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
    >
      <span className="text-[10px] tracking-[0.4em] text-white/30 uppercase font-bold">Scroll</span>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
        <ArrowDown className="text-white/30" size={20} />
      </motion.div>
    </motion.div>
  </section>
);

/* -------------------------------------------------------------------------- */
/*                          PORTFOLIO (Consulting Performance)                */
/* -------------------------------------------------------------------------- */
const PortfolioSection = () => {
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
  ];

  return (
    <section className="py-32 bg-[#050505]">
      <div className="container mx-auto px-6">
        <FadeInUp className="mb-20">
          <div className="mb-12">
            <span className="text-accent-primary font-bold text-[11px] tracking-[0.2em] uppercase mb-4 block">Proven Performance</span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
              성과로<br />증명합니다.
            </h2>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <FilterIcon />
            <div className="flex gap-8">
              {["ALL", "STRATEGY", "PERFORMANCE", "INNOVATION", "HR"].map((cat, i) => (
                <span key={i} className={`text-xs font-bold tracking-widest uppercase ${i === 0 ? "text-white border-b border-white" : "text-white/30"}`}>
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <FadeInUp key={i} delay={i * 0.1}>
              <div className="group relative bg-[#0F0F0F] border border-white/5 hover:border-accent-primary/50 transition-all duration-500 overflow-hidden h-[500px] flex flex-col justify-between p-10 hover:bg-[#141414]">
                {/* Hover Image Background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover blur-sm scale-110 group-hover:scale-100 transition-transform duration-[2s]" />
                  <div className="absolute inset-0 bg-[#050505]/40" />
                </div>

                {/* Top: Category & ID */}
                <div className="flex justify-between items-start relative z-10">
                  <span className="text-xs font-bold tracking-widest uppercase text-accent-primary/70 group-hover:text-accent-primary transition-colors">
                    {c.category}
                  </span>
                  <span className="font-serif italic text-2xl text-white/20 group-hover:text-white/40 transition-colors">
                    {c.id}
                  </span>
                </div>

                {/* Middle: Title */}
                <div className="relative z-10 mt-auto mb-12">
                  <h3 className="text-3xl font-bold text-white mb-2 leading-tight group-hover:translate-x-2 transition-transform duration-500">
                    {c.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-6">
                    {c.client}
                  </p>
                  <div className="h-px w-12 bg-white/20 group-hover:w-full group-hover:bg-accent-primary transition-all duration-700 delay-100" />
                </div>

                {/* Bottom: Result */}
                <div className="relative z-10">
                  <p className="text-lg text-white font-bold mb-2">
                    {c.result}
                  </p>
                  <p className="text-sm text-white/40 mb-6">
                    {c.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((tag, t) => (
                      <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-white/20 border border-white/10 px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <ArrowUpRight className="text-accent-primary" />
                  </div>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
};

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/30 mr-4">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
)

/* -------------------------------------------------------------------------- */
/*                               INSIGHT CARDS                                */
/* -------------------------------------------------------------------------- */
const InsightSection = () => {
  const cards = [
    { category: "STRATEGY", title: "성장 정체", desc: "매출은 늘지만 이익은 제자리입니까? 수익 구조를 재설계하여 영업이익률을 획기적으로 개선합니다." },
    { category: "SYSTEM", title: "창업자 의존", desc: "대표가 없으면 회사가 멈춥니까? 시스템 경영을 도입하여 자율적으로 돌아가는 조직을 만듭니다." },
    { category: "PEOPLE", title: "인재 확보", desc: "핵심 인재가 이탈합니까? 비전과 보상이 일치하는 조직 문화를 구축하여 인재를 확보합니다." },
  ];

  return (
    <section className="py-40 bg-[#050505]">
      <div className="container mx-auto px-6">
        <FadeInUp className="flex flex-col md:flex-row justify-between items-end mb-24">
          <div>
            <span className="text-accent-primary font-bold text-[11px] tracking-[0.2em] uppercase mb-4 block">Key Challenges</span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
              The Real<br />Questions.
            </h2>
          </div>
          <p className="text-white/40 font-light leading-relaxed max-w-md mt-6 md:mt-0 text-right">
            단순한 고민이 아닙니다.<br />
            비즈니스의 생존이 걸린 질문들입니다.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <FadeInUp key={i} delay={i * 0.1}>
              <div className="group bg-[#0A0A0A] p-12 h-[500px] flex flex-col justify-between border border-white/5 hover:border-accent-primary/50 transition-all duration-700 relative overflow-hidden">
                {/* Dark Glass Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10">
                  <span className="text-xs font-bold tracking-widest text-white/30 mb-8 block group-hover:text-accent-primary transition-colors">{card.category}</span>
                  <h3 className="text-4xl lg:text-5xl font-serif italic text-white/80 leading-[0.9] whitespace-pre-line mb-8 group-hover:text-white transition-colors duration-300">
                    {card.title}
                  </h3>
                </div>

                <div className="relative z-10">
                  <div className="h-px w-full bg-white/10 mb-8 max-w-[40px] group-hover:max-w-full group-hover:bg-accent-primary transition-all duration-700" />
                  <p className="text-white/60 leading-relaxed font-light opacity-50 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {card.desc}
                  </p>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                          EXPERTISE (Tombstone)                             */
/* -------------------------------------------------------------------------- */
const ExpertiseSection = () => {
  const services = [
    { num: "01", title: "Corporate Strategy", desc: "Vision 2030, M&A, New Biz Model" },
    { num: "02", title: "Operations", desc: "Cost Optimization, Process Innovation" },
    { num: "03", title: "HR & Organization", desc: "KPI System, Culture, Leadership" },
    { num: "04", title: "Digital Transformation", desc: "AI, Data Analytics, Smart Factory" },
  ];

  return (
    <section className="bg-[#050505] py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="lg:w-1/3">
            <div className="sticky top-40">
              <span className="text-accent-primary font-bold text-[11px] tracking-[0.2em] uppercase mb-4 block">Our Expertise</span>
              <h2 className="text-5xl md:text-7xl font-sans font-black text-white tracking-tighter leading-[0.9] mb-8">
                CORE<br /><span className="text-white/30 font-serif italic">AREAS.</span>
              </h2>
              <p className="text-white/50 text-lg font-light leading-relaxed mb-12">
                기업 성장의 핵심이 되는 4가지 영역.<br />
                가장 본질적인 문제 해결에 집중합니다.
              </p>
              <Link to="/service" className="hidden lg:inline-flex items-center gap-3 text-white font-bold border-b border-white hover:text-accent-primary hover:border-accent-primary transition-colors pb-1">
                View All Services <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {services.map((s, i) => (
              <div key={i} className="bg-[#050505] p-12 hover:bg-[#080808] transition-colors duration-500 group aspect-square flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-4xl font-black text-white/5 group-hover:text-white/10 transition-colors">{s.num}</span>
                  <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-accent-primary transition-colors" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent-primary transition-colors">{s.title}</h3>
                  <p className="text-white/40 text-sm font-light">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                            RESULTS (Spinning Ring)                         */
/* -------------------------------------------------------------------------- */
const ResultsSection = () => {
  return (
    <section className="py-40 bg-[#080808] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeInUp>
            <div className="relative">
              {/* Spinning Text Ring */}
              <div className="absolute inset-0 flex items-center justify-center animate-[spin_40s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-[500px] h-[500px] opacity-10">
                  <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                  <text>
                    <textPath href="#curve" className="text-xs uppercase font-bold tracking-[0.2em] fill-white">
                      • Proven Performance • Data Driven • Infinite Growth • Proven Performance • Data Driven • Infinite Growth
                    </textPath>
                  </text>
                </svg>
              </div>

              <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none relative z-10 mix-blend-overlay opacity-80">
                숫자로<br />증명하는<br />임팩트
              </h2>
            </div>
          </FadeInUp>

          <div className="grid grid-cols-2 gap-12">
            {[
              { label: "완료 프로젝트", val: "200+" },
              { label: "고객 유지율", val: "95%" },
              { label: "평균 ROI", val: "3.5x" },
              { label: "글로벌 파트너", val: "12" },
            ].map((stat, i) => (
              <FadeInUp key={i} delay={i * 0.1}>
                <div className="border-l border-white/20 pl-8">
                  <div className="text-5xl md:text-6xl font-black text-white mb-2">{stat.val}</div>
                  <div className="text-sm font-bold text-accent-primary uppercase tracking-widest">{stat.label}</div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                                  CTA                                       */
/* -------------------------------------------------------------------------- */
/* -------------------------------------------------------------------------- */
/*                          PHILOSOPHY (Our Standard)                         */
/* -------------------------------------------------------------------------- */
const PhilosophySection = () => {
  return (
    <section className="py-40 bg-[#050505] border-t border-white/5 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <FadeInUp>
            <div className="mb-12 md:mb-0">
              <span className="text-accent-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Standard</span>
              <h2 className="text-4xl md:text-6xl font-black leading-tight mb-12">
                '적당히'는 없습니다.<br />
                <span className="text-white/40">Only Excellence.</span>
              </h2>
              <div className="space-y-10">
                {[
                  { title: "No Compromise", desc: "타협하지 않는 품질. 우리가 만족하지 못하면 고객에게 전달하지 않습니다." },
                  { title: "Impact Driven", desc: "보고서를 위한 보고서가 아닌, 실제 현금을 창출하는 임팩트에 집중합니다." },
                  { title: "Total Confidentiality", desc: "고객의 비밀 유지는 목숨과 같습니다. 업계 최고 수준의 보안을 약속합니다." }
                ].map((item, i) => (
                  <div key={i} className="pl-6 border-l border-white/20">
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-white/50 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="relative flex justify-center">
              <div className="aspect-square w-full max-w-[500px] rounded-full border border-white/10 flex items-center justify-center p-12 relative animate-[spin_60s_linear_infinite]">
                <div className="absolute inset-0 border border-white/5 rounded-full scale-125" />
                <div className="text-center">
                  <Quote size={48} className="text-accent-primary mx-auto mb-6 opacity-50" />
                  <p className="text-2xl md:text-3xl font-serif italic text-white/80 leading-relaxed break-keep">
                    "우리의 목표는 단순히 고객을 돕는 것이 아니라,<br />
                    고객을 업계의 <span className="text-white font-bold not-italic">지배적인 리더</span>로<br />
                    만드는 것입니다."
                  </p>
                  <p className="mt-10 text-sm font-bold uppercase tracking-widest text-white/40">CEO & Founder</p>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-[#050505] overflow-x-hidden selection:bg-white selection:text-black">
      <HeroSection />
      <PortfolioSection />
      <InsightSection />
      <ExpertiseSection />
      <ResultsSection />
      <PhilosophySection />
    </div>
  );
};

export default Home;
