import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Star, Crown, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const Pricing = () => {
  // Scroll to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const packages = [
    {
      category: "Corporate Strategy",
      desc: "지속 가능한 성장을 위한 기업의 두뇌",
      icon: <Crown size={32} className="text-accent-primary" />,
      items: [
        {
          title: "Management Diagnosis",
          subtitle: "경영 진단 & 전략 수립",
          price: "Project Basis",
          features: ["기업 내/외부 환경 정밀 진단", "핵심 경쟁력 및 성장 동력 발굴", "중장기 비즈니스 로드맵 수립", "재무 건전성 및 리스크 분석"]
        },
        {
          title: "Performance System",
          subtitle: "성과 관리 시스템 구축",
          price: "3~6 Months",
          features: ["전사/팀/개인 KPI 설정", "성과 평가 시스템 설계", "보상 체계(Incentive) 최적화", "데이터 기반 의사결정 구조"]
        },
        {
          title: "New Venture",
          subtitle: "신사업 발굴 & 스케일업",
          price: "Retainer / Project",
          features: ["글로벌 벤치마킹 & 시장 조사", "신규 BM 설계 및 타당성 검토", "GTM(Go-to-Market) 전략", "투자 유치(IR) 및 피칭 코칭"]
        },
      ]
    },
    {
      category: "Operations & HR",
      desc: "조직의 실행력을 극대화하는 시스템",
      icon: <Shield size={32} className="text-white/60" />,
      items: [
        {
          title: "Process Innovation",
          subtitle: "운영 효율화 컨설팅",
          price: "Monthly Retainer",
          features: ["업무 프로세스 진단(PI)", "운영 비용 절감 & 리스크 관리", "현장 문제 해결 & 개선 코칭", "임직원 역량 강화 교육"]
        },
        {
          title: "Culture & Leadership",
          subtitle: "조직 문화 & 리더십",
          price: "Annual Partnership",
          features: ["조직 몰입도 진단", "핵심 가치 내재화 프로그램", "리더십 & 중간관리자 코칭", "수평적 소통 문화 정착"]
        },
        {
          title: "HR Structure",
          subtitle: "HR 시스템 구축",
          price: "Project Basis",
          features: ["채용 전략 및 프로세스 설계", "직무 분석 & 조직 재설계", "커리어 패스(CDP) 로드맵", "인사 규정 및 제도 정비"]
        },
      ]
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent-primary selection:text-white relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

      {/* Hero */}
      <section className="relative pt-40 pb-32 container mx-auto px-6 md:px-12 z-10">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
          <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-white/20" />
            <span className="text-accent-primary font-bold tracking-[0.2em] uppercase text-sm">Memberships & Plans</span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-black mb-10 leading-[0.9] tracking-tighter">
            EXECUTIVE<br />
            <span className="text-white/30 font-serif italic">ENGAGEMENTS.</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-xl text-white/60 leading-relaxed max-w-2xl font-light border-l border-white/20 pl-8">
            단순한 자문이 아닙니다. 비즈니스의 운명을 바꾸는 파트너십입니다.<br />
            귀사의 단계와 목표에 최적화된 경영 솔루션을 제안합니다.
          </motion.p>
        </motion.div>
      </section>

      {/* Packages */}
      <section className="pb-40">
        <div className="container mx-auto px-6 md:px-12">
          <div className="space-y-40">
            {packages.map((group, gi) => (
              <div key={gi} className="relative">
                {/* Category Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8"
                >
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
                      {group.icon}
                    </div>
                    <div>
                      <h3 className="text-3xl md:text-5xl font-serif text-white mb-2">{group.category}</h3>
                      <p className="text-sm text-white/40 tracking-widest uppercase">{group.desc}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Cards Grid */}
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {group.items.map((item, i) => (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      className="group relative bg-[#0A0A0A] border border-white/10 hover:border-accent-primary/50 transition-all duration-500 overflow-hidden flex flex-col min-h-[500px]"
                    >
                      {/* Hover Glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                      <div className="p-10 flex flex-col h-full relative z-10">
                        <div className="mb-8">
                          <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-accent-primary transition-colors duration-300">{item.title}</h4>
                          <p className="text-white/50 text-sm">{item.subtitle}</p>
                        </div>

                        <div className="mb-10 pb-10 border-b border-white/10">
                          <span className="text-3xl font-serif text-white block mb-1">{item.price}</span>
                          <span className="text-xs text-white/30 uppercase tracking-widest">Expected Duration</span>
                        </div>

                        <ul className="space-y-4 mb-12 flex-grow">
                          {item.features.map((f, j) => (
                            <li key={j} className="flex items-start gap-4 text-white/60 text-sm font-light">
                              <Check size={16} className="text-accent-primary shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{f}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto">
                          <Link to="/contact" className="flex items-center gap-4 text-white/40 group-hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
                            Inquire Now <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default Pricing;
