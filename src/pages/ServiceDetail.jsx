import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Star, Zap, ShieldCheck, BarChart3, ChevronRight } from 'lucide-react';
import TextReveal from '../components/common/TextReveal';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const ServiceDetail = () => {
  const { id } = useParams();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const serviceData = {
    'service-1': {
      title: "Corporate Strategy",
      subtitle: "Management Diagnosis & Strategy",
      desc: "감으로 하는 경영이 아닙니다. 철저한 데이터 분석과 시장 진단으로 기업의 성공 로드맵을 설계합니다.",
      heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
      content: {
        intro: {
          title: "성공하는 기업의 시작점",
          text: "기업이 정체되어 있다면 원인은 내부에 있습니다. 유니버랩은 객관적인 시각으로 기업의 '현재'를 진단하고, '미래'를 설계합니다. 재무, 인사, 운영, 전략 등 경영 전반의 데이터를 분석하여 핵심 문제(Key Problem)를 도출하고, 실행 가능한 전략(Actionable Strategy)을 수립합니다."
        },
        pricing: [
          { name: "기초 경영 진단", price: "3,000,000", vat: "VAT별도", features: ["기업 내/외부 환경 분석", "재무 제표 분석", "핵심 경쟁력 도출", "진단 리포트 제공"] },
          { name: "중장기 전략 수립", price: "15,000,000", vat: "VAT별도", features: ["비전 2030 수립", "사업 포트폴리오 재편", "연차별 성장 로드맵", "조직 개편안 제시"] },
          { name: "프리미엄 자문 (Retainer)", price: "5,500,000", vat: "월/VAT별도", features: ["경영진 정기 미팅 (주 1회/월 4회)", "수시 경영 자문", "의사결정 검토 및 리스크 관리", "투자 유치(IR) 자문"] }
        ]
      }
    },
    'service-2': {
      title: "Process Innovation",
      subtitle: "Process & Performance Innovation",
      desc: "열심히 일하는 것보다 잘하는 것이 중요합니다. 조직의 비효율을 제거하고 성과를 극대화합니다.",
      heroImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop",
      content: {
        intro: {
          title: "숫자로 증명되는 조직의 변화",
          text: "직원들은 열심히 하는데 성과가 안 나오나요? 시스템의 부재가 원인일 수 있습니다. 유니버랩은 모호한 목표 대신 명확한 KPI(핵심 성과 지표)를 설정하고, 이를 달성하기 위한 업무 프로세스(SOP)를 구축합니다. 개인의 역량에 의존하던 업무를 '시스템'으로 전환하여, 누가 해도 동일한 고성과를 내도록 만듭니다."
        },
        pricing: [
          { name: "KPI 설정 및 평가 체계", price: "5,000,000", vat: "VAT별도", features: ["전사/팀/개인 KPI 도출", "성과 평가 모델링", "보상 체계(Incentive) 설계"] },
          { name: "업무 프로세스 최적화", price: "8,000,000", vat: "VAT별도", features: ["AS-IS 프로세스 분석", "병목 구간(Bottleneck) 제거", "업무 매뉴얼(SOP) 제작", "협업 툴 도입 및 교육"] },
          { name: "조직 문화 혁신", price: "10,000,000", vat: "VAT별도", features: ["조직 진단 설문", "핵심 가치 내재화 프로그램", "리더십 코칭", "타운홀 미팅 운영 지원"] }
        ]
      }
    },
    'service-3': {
      title: "Scale-up & Ventures",
      subtitle: "New Business & Scale-up",
      desc: "시장의 판을 흔드는 게임 체인저가 되십시오. 새로운 성장 동력을 발굴하고 확장합니다.",
      heroImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000&auto=format&fit=crop",
      content: {
        intro: {
          title: "지속 가능한 성장을 위한 도전",
          text: "기존 사업만으로는 성장에 한계가 있습니다. 유니버랩은 글로벌 트렌드와 시장의 빈틈(Niche)을 분석하여 귀사에 꼭 맞는 신규 비즈니스 모델(BM)을 제안합니다. 아이디어 발굴부터 타당성 검토(Feasibility Study), 파일럿 테스트, 그리고 본격적인 시장 진입(GTM)까지. 신사업의 성공 확률을 높이는 체계적인 프로세스를 제공합니다."
        },
        pricing: [
          { name: "신사업 타당성 검토", price: "10,000,000", vat: "VAT별도", features: ["시장 규모 및 성장성 분석", "경쟁사 현황 조사", "수익성 시뮬레이션", "리스크 요인 분석"] },
          { name: "비즈니스 모델(BM) 설계", price: "Consulting", vat: "별도 협의", features: ["수익 창출 구조 설계", "파트너십 구축 전략", "MVP(최소기능제품) 기획", "GTM 전략 수립"] },
          { name: "투자 유치(IR) 컨설팅", price: "30,000,000", vat: "성공보수 별도", features: ["IR 스토리라인 기획", "투자 제안서(Deck) 제작", "피칭 코칭", "투자기관 네트워킹"] }
        ]
      }
    },
    'service-4': {
      title: "ESG Management",
      subtitle: "ESG & Sustainability",
      desc: "존경받는 기업이 오래 살아남습니다. 사회적 가치와 이익을 동시에 추구합니다.",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
      content: {
        intro: {
          title: "기업 가치를 높이는 ESG 전략",
          text: "ESG(환경, 사회, 지배구조)는 이제 기업 평가의 핵심 척도입니다. 유니버랩은 보여주기식 활동이 아닌, 기업의 본질과 연계된 진정성 있는 ESG 전략을 수립합니다. 친환경 프로세스 도입, 지역사회 공헌 프로그램, 투명한 지배구조 확립을 통해 이해관계자에게 신뢰받는 '지속 가능한 브랜드'를 만듭니다."
        },
        pricing: [
          { name: "ESG 경영 진단", price: "5,000,000", vat: "VAT별도", features: ["K-ESG 가이드라인 기반 진단", "취약점 분석 및 개선 과제", "평가 등급 모의 시뮬레이션"] },
          { name: "지속가능경영 보고서", price: "20,000,000", vat: "VAT별도/Start", features: ["중대성 평가", "데이터 검증", "보고서 기획 및 디자인", "제3자 검증 지원"] },
          { name: "ESG 캠페인 기획/실행", price: "Consulting", vat: "별도 협의", features: ["차별화된 CSR/CSV 프로그램", "임직원 참여 캠페인", "대외 홍보 및 브랜딩"] }
        ]
      }
    }
  };

  const data = serviceData[id];

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white">
        <div className="text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Service Not Found</h2>
          <Link to="/service" className="text-accent-primary hover:underline">Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-accent-primary selection:text-white transition-colors duration-500">

      {/* -------------------------------------------------------------------------- */
      /*                               HERO SECTION                                 */
      /* -------------------------------------------------------------------------- */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img src={data.heroImage} alt={data.title} className="w-full h-full object-cover opacity-40" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-[#050505]/60 to-[#050505]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#050505]/50 to-[#050505]" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20">
          <motion.div
            initial="hidden" animate="visible" variants={staggerContainer}
            className="max-w-5xl"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
              <Link to="/service" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-bold tracking-widest uppercase">
                <ChevronRight className="rotate-180" size={16} /> Back to Services
              </Link>
              <div className="w-12 h-px bg-white/20" />
              <span className="text-accent-primary font-bold tracking-[0.2em] uppercase text-sm">{data.subtitle}</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-12 leading-[0.9]">
              {data.title.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/70 leading-relaxed font-light max-w-2xl border-l-2 border-accent-primary pl-8 ml-2">
              {data.desc}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             INTRO & ANALYSIS                               */
      /* -------------------------------------------------------------------------- */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="flex-1"
            >
              <span className="text-accent-primary font-bold tracking-widest uppercase block mb-4">The Challenge</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
                {data.content.intro.title}
              </h2>
            </motion.div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: 0.2 }}
              className="flex-1"
            >
              <p className="text-lg text-white/60 leading-relaxed whitespace-pre-line font-light">
                {data.content.intro.text}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             PRICING (DEAL CARDS)                           */
      /* -------------------------------------------------------------------------- */}
      <section className="py-32 bg-[#0A0A0A] relative border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-12">
            <div>
              <span className="text-accent-primary font-bold tracking-widest uppercase block mb-4">Engagements</span>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">Services & Cost</h2>
            </div>
            <p className="text-white/40 max-w-md text-right hidden md:block">
              투명한 정가제(Price Tag)를 통해<br />
              예측 가능한 예산 범위 내에서 최상의 결과를 제공합니다.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {data.content.pricing.map((plan, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group relative bg-[#0F0F0F] border border-white/5 hover:border-accent-primary/30 transition-all duration-500 flex flex-col min-h-[600px]"
              >
                {/* Top: Header */}
                <div className="p-10 border-b border-white/5 bg-[#121212] group-hover:bg-[#151515] transition-colors relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Star className="text-accent-primary/20 fill-accent-primary/20" size={60} strokeWidth={1} />
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-2 relative z-10">{plan.name}</h3>
                  <span className="text-xs font-bold tracking-widest text-white/30 uppercase block">{plan.vat}</span>
                </div>

                {/* Middle: Features */}
                <div className="p-10 flex-grow">
                  <div className="mb-10">
                    <span className="text-4xl font-black text-white block mb-1">
                      {plan.price === "Consulting" ? "Custom" : `₩${plan.price}`}
                    </span>
                    {plan.price !== "Consulting" && <span className="text-sm text-white/40 uppercase tracking-wider">Per Project / Basic</span>}
                  </div>

                  <ul className="space-y-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-4 text-white/60 group-hover:text-white/80 transition-colors">
                        <div className="mt-1 w-1 h-1 bg-accent-primary rounded-full shrink-0" />
                        <span className="text-sm leading-relaxed font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom: Action */}
                <div className="p-10 border-t border-white/5 mt-auto bg-[#121212] group-hover:bg-accent-primary group-hover:border-accent-primary transition-all duration-500">
                  <Link to="/contact" className="flex items-center justify-between w-full group/btn">
                    <span className="font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors text-sm">Inquire Now</span>
                    <ArrowRight className="text-white/20 group-hover:text-white transform group-hover:translate-x-2 transition-all duration-300" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------- */
      /*                             CTA                                            */
      /* -------------------------------------------------------------------------- */}
      <section className="py-32 bg-[#050505] border-t border-white/10 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-serif mb-12 text-white">
            Ready to initiate change?
          </h2>
          <Link to="/contact" className="inline-block border-b border-white/30 pb-1 text-white/60 hover:text-white hover:border-white transition-all text-sm tracking-[0.2em] uppercase">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
