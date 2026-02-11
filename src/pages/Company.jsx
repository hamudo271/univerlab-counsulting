import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const Company = () => {
  const values = [
    {
      num: "01",
      title: "Expertise",
      kor: "압도적 전문성",
      desc: "우리는 경영의 프로페셔널입니다. 수많은 성공 사례와 데이터가 우리의 실력을 증명합니다."
    },
    {
      num: "02",
      title: "Tenacity",
      kor: "집요한 실행",
      desc: "계획에 그치지 않습니다. 문제가 해결되고 성과가 나올 때까지 현장에서 집요하게 파고듭니다."
    },
    {
      num: "03",
      title: "Integrity",
      kor: "투명한 책임",
      desc: "모든 과정과 결과를 투명하게 공유하며, 우리가 제안한 솔루션에 대해 끝까지 책임을 집니다."
    },
  ];

  const process = [
    { step: "Diagnosis", title: "현황 진단", desc: "재무, 인사, 운영 전반의\n정밀 데이터 분석" },
    { step: "Strategy", title: "전략 수립", desc: "실행 가능한 최적의\n맞춤형 솔루션 도출" },
    { step: "Execution", title: "현장 실행", desc: "임직원과 함께하는\n실질적 변화 관리" },
    { step: "Monitoring", title: "성과 측정", desc: "KPI 달성 여부 추적 및\n지속적 사후 관리" },
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white font-sans selection:bg-white selection:text-black">
      {/* -------------------------------------------------------------------------- */}
      {/*                               HERO SECTION                                 */}
      {/* -------------------------------------------------------------------------- */}
      <section className="relative pt-48 pb-32 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="max-w-6xl">
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-12 leading-[0.9]">
              MANAGEMENT<br />
              <span className="text-[#333]">IS SCIENCE.</span>
            </h1>
            <div className="flex flex-col md:flex-row gap-8 md:gap-24 items-start border-t border-white/20 pt-12">
              <p className="text-sm font-bold tracking-widest uppercase text-white/40 max-w-[200px]">
                Univerlab Philosophy
              </p>
              <p className="text-xl md:text-3xl font-medium leading-relaxed max-w-3xl text-white/80">
                경영은 감이 아닙니다. 과학입니다.<br />
                철저한 <span className="text-white border-b border-white">데이터</span>와 <span className="text-white border-b border-white">검증된 방법론</span>으로<br />
                기업의 불확실성을 통제 가능한 성과로 바꿉니다.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */}
      {/*                             CORE VALUES (Grid)                             */}
      {/* -------------------------------------------------------------------------- */}
      <section className="border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: i * 0.1 }}
              className="p-12 md:p-16 hover:bg-white/5 transition-colors duration-500 group min-h-[400px] flex flex-col justify-between"
            >
              <div>
                <span className="block text-6xl md:text-8xl font-black text-[#1a1a1a] group-hover:text-white/10 transition-colors duration-500 mb-8 font-serif">
                  {v.num}
                </span>
                <h3 className="text-sm font-bold tracking-[0.2em] text-accent-primary uppercase mb-2">
                  {v.title}
                </h3>
                <p className="text-3xl font-bold mb-6">{v.kor}</p>
              </div>
              <p className="text-white/60 leading-relaxed text-lg border-t border-white/10 pt-6">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */}
      {/*                         PHILOSOPHY (Standard - RETAINED)                   */}
      {/* -------------------------------------------------------------------------- */}
      <section className="py-40 bg-zinc-950 border-b border-white/10 text-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-accent-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Standard</span>
              <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
                '적당히'는 없습니다.<br />
                <span className="text-white/40">Only Excellence.</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "No Compromise", desc: "타협하지 않는 품질. 우리가 만족하지 못하면 고객에게 전달하지 않습니다." },
                  { title: "Impact Driven", desc: "보고서를 위한 보고서가 아닌, 실제 현금을 창출하는 임팩트에 집중합니다." },
                  { title: "Total Confidentiality", desc: "고객의 비밀 유지는 목숨과 같습니다. 업계 최고 수준의 보안을 약속합니다." }
                ].map((item, i) => (
                  <div key={i} className="pl-6 border-l border-white/20">
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-white/50">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-full border border-white/10 flex items-center justify-center p-12 relative animate-[spin_60s_linear_infinite]">
                <div className="absolute inset-0 border border-white/5 rounded-full scale-125" />
                <div className="text-center">
                  <Quote size={48} className="text-accent-primary mx-auto mb-6 opacity-50" />
                  <p className="text-2xl font-serif italic text-white/80 leading-relaxed">
                    "우리의 목표는 단순히 고객을 돕는 것이 아니라,<br />
                    고객을 업계의 <span className="text-white font-bold not-italic">지배적인 리더</span>로<br />
                    만드는 것입니다."
                  </p>
                  <p className="mt-8 text-sm font-bold uppercase tracking-widest text-white/40">CEO & Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */}
      {/*                             PROCESS (Timeline)                             */}
      {/* -------------------------------------------------------------------------- */}
      <section className="py-32 border-b border-white/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none">
              The Standard<br />Process
            </h2>
            <p className="text-white/50 text-right max-w-sm">
              유니버랩의 컨설팅은 표준화된 프로세스를 따릅니다.<br />
              예측 가능한 과정, 예측 가능한 결과.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-white/10">
            {process.map((p, i) => (
              <div key={i} className={`p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/10 last:border-0 relative hover:bg-white/5 transition-colors duration-300`}>
                <div className="absolute top-4 right-4 text-xs font-mono text-white/30">
                  STEP 0{i + 1}
                </div>
                <div className="h-2 w-2 bg-accent-primary mb-8" />
                <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">{p.step}</h3>
                <div className="text-2xl font-bold mb-4">{p.title}</div>
                <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */}
      {/*                             KEY METRICS (Data)                             */}
      {/* -------------------------------------------------------------------------- */}
      <section className="py-32 border-b border-white/10 bg-zinc-950">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20">
            <div>
              <span className="text-accent-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Impact</span>
              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                숫자로 증명하는<br />
                압도적 성과
              </h2>
            </div>
            <p className="text-white/50 text-right max-w-md mt-6 md:mt-0">
              우리의 성과는 고객사의 성장으로 증명됩니다.<br />
              말뿐인 전략이 아닌, 실질적인 숫자의 변화를 만듭니다.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/10 pt-12">
            {[
              { label: "Cumulative Projects", value: "200+", desc: "누적 프로젝트 수행" },
              { label: "Avg. ROI", value: "350%", desc: "평균 투자 대비 수익률" },
              { label: "Client Retention", value: "95%", desc: "고객사 재계약률" },
              { label: "Growth Rate", value: "120%", desc: "고객사 평균 성장률" }
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-4xl md:text-6xl font-black mb-4 text-white tracking-tighter">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-accent-primary uppercase tracking-widest mb-2">
                  {stat.label}
                </div>
                <div className="text-white/40 text-sm">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */}
      {/*                             INDUSTRY FOCUS                                 */}
      {/* -------------------------------------------------------------------------- */}
      <section className="py-32 bg-[#0A0A0A]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Industry<br />Expertise
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-12">
                유니버랩은 다양한 산업군에 대한 깊은 이해를 바탕으로,<br />
                각 산업의 특성에 맞는 맞춤형 솔루션을 제공합니다.<br />
                제조부터 IT까지, 산업의 경계를 넘어 혁신을 만듭니다.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Manufacturing", "IT & Tech", "Retail", "Finance", "Bio & Healthcare", "Energy"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 border border-white/10 rounded-full text-sm text-white/60 font-medium hover:bg-white hover:text-black transition-colors duration-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {[
                { title: "Corporate Strategy", desc: "전사적 비전 수립 및 중장기 성장 전략" },
                { title: "Operational Excellence", desc: "생산성 향상 및 비용 최적화 프로세스 구축" },
                { title: "Digital Transformation", desc: "AI 및 데이터 기반의 디지털 경영 전환" },
                { title: "M&A & Investment", desc: "기업 가치 평가 및 인수합병 전략 자문" }
              ].map((bg, i) => (
                <div key={i} className="group border-b border-white/10 pb-8 hover:border-accent-primary transition-colors duration-300">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-primary transition-colors">{bg.title}</h3>
                  <p className="text-white/40 text-sm">{bg.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
