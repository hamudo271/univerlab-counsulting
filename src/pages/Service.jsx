import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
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

const Service = () => {
  const services = [
    {
      id: "01",
      title: "Corporate Strategy",
      kor: "전략 컨설팅",
      desc: "불확실한 시장에서 기업이 나아가야 할 명확한 좌표를 제시합니다.",
      details: ["비전 2030 수립", "신사업 타당성 분석", "사업 포트폴리오 재편", "M&A 및 투자 전략"]
    },
    {
      id: "02",
      title: "Operations Excellence",
      kor: "운영 및 성과 관리",
      desc: "데이터를 기반으로 비효율을 제거하고 압도적인 생산성을 확보합니다.",
      details: ["전사 KPI/OKR 설정", "프로세스 혁신 (PI)", "비용 절감 및 효율화", "SCM/생산 최적화"]
    },
    {
      id: "03",
      title: "Organization & HR",
      kor: "조직 및 인사",
      desc: "전략을 실행하는 것은 결국 사람입니다. 몰입하는 조직 문화를 만듭니다.",
      details: ["조직 구조 재설계", "평가/보상 체계 고도화", "리더십 파이프라인", "조직문화 진단"]
    },
    {
      id: "04",
      title: "Digital Transformation",
      kor: "디지털 전환",
      desc: "기술을 통해 기존의 비즈니스 모델을 파괴적 혁신으로 이끕니다.",
      details: ["ERP/CRM 도입 자문", "데이터 분석 체계", "스마트 팩토리 기획", "디지털 신사업"]
    }
  ];

  const process = [
    { step: "01", title: "Diagnosis", desc: "현황 정밀 진단" },
    { step: "02", title: "Strategy", desc: "맞춤형 전략 수립" },
    { step: "03", title: "Execution", desc: "현장 실행 지원" },
    { step: "04", title: "Review", desc: "성과 측정 및 보완" },
  ];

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
            <motion.h1 variants={fadeInUp} className="text-7xl md:text-[8rem] font-black tracking-tighter mb-12 leading-[0.9]">
              SERVICE <span className="font-serif italic font-medium text-white/50">&</span><br />
              <span className="text-white">SOLUTIONS.</span>
            </motion.h1>

            <div className="flex flex-col md:flex-row gap-8 md:gap-24 items-start border-t border-white/20 pt-12">
              <motion.p variants={fadeInUp} className="text-sm font-bold tracking-[0.2em] uppercase text-accent-primary max-w-[200px]">
                Core Expertise
              </motion.p>
              <motion.p variants={fadeInUp} className="text-2xl md:text-4xl font-serif font-light leading-relaxed max-w-4xl text-white/90">
                Reports don't change companies. <br />
                <span className="font-sans font-bold border-b-2 border-accent-primary">Executive Action</span> does.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             SERVICE LIST (Interactive)                     */
      /* -------------------------------------------------------------------------- */}
      <section>
        {services.map((s, i) => (
          <div key={i} className="group border-b border-white/10 hover:bg-[#0A0A0A] transition-all duration-500 cursor-default">
            <div className="container mx-auto px-6 md:px-12 py-24">
              <div className="flex flex-col md:flex-row gap-12 md:gap-32 items-start">

                {/* Left: ID & Title */}
                <div className="md:w-5/12 relative">
                  <span className="absolute -left-4 top-0 text-[10rem] font-serif font-black text-white/[0.02] leading-none -z-10 group-hover:text-white/[0.05] transition-colors duration-500 select-none">
                    {s.id}
                  </span>
                  <h2 className="text-5xl md:text-6xl font-serif italic text-white/50 group-hover:text-white transition-colors duration-500 mb-6">
                    {s.title}
                  </h2>
                  <div className="h-0.5 w-12 bg-accent-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
                </div>

                {/* Right: Content */}
                <div className="md:w-7/12 flex flex-col pt-4">
                  <h3 className="text-3xl font-bold mb-6 text-white group-hover:translate-x-2 transition-transform duration-300">
                    {s.kor}
                  </h3>
                  <p className="text-xl text-white/60 leading-relaxed mb-10 max-w-2xl group-hover:text-white/80 transition-colors duration-300">
                    {s.desc}
                  </p>

                  {/* Detail Tags - Scale/Fade interaction */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                    {s.details.map((d, j) => (
                      <div key={j} className="flex items-center gap-3 text-sm font-medium text-white/30 group-hover:text-white/70 transition-colors duration-500" style={{ transitionDelay: `${j * 50}ms` }}>
                        <Plus size={12} className="text-accent-primary" />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             PROCESS (Timeline)                             */
      /* -------------------------------------------------------------------------- */}
      <section className="py-32 bg-zinc-950">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Execution Method</h2>
            <p className="text-white/50 text-lg max-w-2xl">
              검증된 4단계 프로세스를 통해 전략을 현실로 만듭니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-white/10">
            {process.map((p, i) => (
              <div key={i} className="pt-12 relative group">
                <div className="hidden md:block absolute top-0 left-0 w-full h-[1px] bg-white/10 group-hover:bg-accent-primary transition-colors duration-500" />
                <div className="hidden md:block absolute top-[-5px] left-0 w-[10px] h-[10px] rounded-full bg-[#1a1a1a] border border-white/30 group-hover:border-accent-primary group-hover:bg-accent-primary transition-all duration-500" />

                <span className="block text-5xl font-black text-white/10 mb-6 group-hover:text-white/30 transition-colors">
                  {p.step}
                </span>
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-white/50">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             RECENT ENGAGEMENTS                             */
      /* -------------------------------------------------------------------------- */}
      <section className="py-40 bg-zinc-950 border-t border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <span className="text-accent-primary font-bold tracking-widest uppercase text-sm mb-4 block">Proven Performance</span>
              <h2 className="text-5xl md:text-7xl font-sans font-black leading-none tracking-tighter">
                Track<br /><span className="text-white/30 font-serif italic">Record.</span>
              </h2>
            </motion.div>

            <Link to="/portfolio" className="hidden md:inline-flex items-center gap-3 text-white font-bold hover:text-accent-primary transition-colors mt-8 md:mt-0 group">
              View All Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { client: "Global Tech A Corp", project: "Post-Merger Integration", category: "Strategy", result: "Synergy Roadmap & Org Restructuring" },
              { client: "Retail Group B", project: "Subscription Model Pivot", category: "Business Model", result: "New Revenue Stream Launch" },
              { client: "Manufacturing C Ind", project: "Smart Factory Optimization", category: "Operations", result: "15% Productivity Increase" },
              { client: "Bio-Pharma D Inc", project: "North America Market Entry", category: "Global Strategy", result: "Strategic Partnership & Branch Setup" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-[#0F0F0F] border border-white/5 hover:border-accent-primary/50 hover:bg-[#141414] transition-all duration-500 relative overflow-hidden"
              >
                {/* Decorative background number */}
                <span className="absolute top-4 right-6 text-6xl font-black text-white/[0.02] group-hover:text-white/[0.04] transition-colors">
                  0{i + 1}
                </span>

                <div className="flex justify-between items-start mb-12">
                  <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase text-white/60 group-hover:text-accent-primary group-hover:border-accent-primary/30 transition-colors">
                    {item.category}
                  </span>
                  <ArrowUpRight className="text-white/20 group-hover:text-accent-primary transition-colors" size={24} />
                </div>

                <h3 className="text-3xl font-serif font-medium text-white mb-2 group-hover:text-white hover:underline decoration-1 underline-offset-4 transition-all">
                  {item.project}
                </h3>
                <p className="text-sm font-bold text-white/40 uppercase tracking-wider mb-6">
                  {item.client}
                </p>
                <div className="pt-6 border-t border-white/5 group-hover:border-white/10 transition-colors">
                  <p className="text-white/60 text-lg">
                    "<span className="text-white">{item.result}</span>"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             SERVICE PROMISE (Premium)                      */
      /* -------------------------------------------------------------------------- */}
      <section className="py-40 bg-[#050505] border-t border-white/10 relative overflow-hidden">
        {/* Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-xl font-bold tracking-[0.3em] uppercase text-accent-primary mb-12">
              Our Philosophy
            </h2>

            <div className="max-w-4xl mx-auto relative">
              {/* Decorative Quote Marks */}
              <span className="absolute -top-12 -left-4 text-8xl font-serif text-white/10 opacity-50">“</span>

              <p className="text-3xl md:text-5xl font-serif font-medium leading-relaxed text-white/90 mb-16">
                Reports don't change the world.<br />
                <span className="text-white border-b-2 border-accent-primary pb-1">Decisive Action</span> does.
              </p>

              <div className="space-y-6 text-lg text-white/50 font-light leading-loose">
                <p>
                  유니버랩은 "보기 좋은 보고서"를 지양합니다.<br className="hidden md:block" />
                  우리는 고객의 비즈니스 현장에 즉시 적용 가능한 <strong className="text-white font-medium">실질적인 솔루션</strong>만을 제안하며,<br className="hidden md:block" />
                  모든 프로젝트에서 <strong className="text-white font-medium">최고 수준의 보안(Security)</strong>을 유지할 것을 약속드립니다.
                </p>
              </div>

              {/* Signature Block */}
              <div className="mt-20 flex flex-col items-center">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent mb-8" />
                <p className="font-serif italic text-2xl text-white mb-2">Univerlab Media</p>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-white/30">Consulting Group</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Service;
