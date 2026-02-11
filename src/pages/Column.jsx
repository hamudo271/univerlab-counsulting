import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import TextReveal from '../components/common/TextReveal';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const Column = () => {
  const columns = [
    { id: 1, title: "수익은 매출이 아니라 시스템에서 나온다", desc: "같은 매출이라도 수익률이 30% 이상 차이가 나는 이유. 수익 구조를 결정짓는 경영 시스템의 비밀을 분석합니다.", date: "2026.02.05", category: "수익 전략", readTime: "7분" },
    { id: 2, title: "KPI를 설정했는데 왜 성과가 안 날까", desc: "숫자만 설정하고 관리하지 않으면 KPI는 무용지물입니다. 실제 성과로 이어지는 KPI 관리 체계를 공유합니다.", date: "2026.01.28", category: "성과 관리", readTime: "5분" },
    { id: 3, title: "직원이 금방 퇴사하는 진짜 이유", desc: "급여가 문제가 아닙니다. 채용부터 온보딩, 평가, 성장 경로까지 — 사람이 남는 조직의 HR 시스템을 소개합니다.", date: "2026.01.20", category: "HR·조직", readTime: "6분" },
    { id: 4, title: "보고서로 끝나는 컨설팅이 실패하는 이유", desc: "전략은 있는데 실행이 안 됩니다. 현장 밀착형 컨설팅만이 실질적 변화를 이끌어내는 이유를 설명합니다.", date: "2026.01.15", category: "컨설팅 인사이트", readTime: "4분" },
    { id: 5, title: "데이터 기반 의사결정, 어디서부터 시작할까", desc: "감에 의존하는 경영에서 벗어나고 싶지만 방법을 모르겠다면. 데이터 경영의 첫 걸음을 안내합니다.", date: "2026.01.08", category: "데이터 경영", readTime: "8분" },
    { id: 6, title: "2026년 중소기업 경영 트렌드 리포트", desc: "AI 도입, ESG 경영, 하이브리드 근무 — 2026년 중소기업이 반드시 준비해야 할 경영 트렌드를 정리합니다.", date: "2026.01.02", category: "경영 트렌드", readTime: "10분" },
  ];

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <p className="text-white/40 font-medium tracking-widest uppercase text-sm mb-8">Management Insight</p>
            <TextReveal>
              <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">경영 인사이트</h1>
            </TextReveal>
            <TextReveal delay={0.2}>
              <p className="text-xl text-white/50 max-w-2xl leading-relaxed">
                성공하는 기업의 경영 전략과 트렌드를 공유합니다.<br />
                유니버랩 컨설턴트가 직접 작성한 실전 인사이트입니다.
              </p>
            </TextReveal>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="relative py-20 bg-zinc-950">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {columns.map((item, index) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                className="group relative flex flex-col h-full bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 backdrop-blur-sm cursor-pointer"
              >
                <div className="p-8 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/60 group-hover:bg-white/10 group-hover:text-white transition-colors">
                      {item.category}
                    </span>
                    <span className="text-xs text-white/30">{item.readTime} 읽기</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 leading-tight group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6 flex-grow">
                    {item.desc}
                  </p>
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                    <span className="text-sm text-white/30 font-mono">{item.date}</span>
                    <span className="flex items-center gap-2 text-sm font-bold text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all">
                      읽기 <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Column;
