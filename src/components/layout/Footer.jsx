import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white/60 py-24 md:py-32 border-t border-white/5 font-sans relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-accent-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Pre-Footer CTA */}
        <div className="mb-24 md:mb-32 border-b border-white/10 pb-20">
          <div className="max-w-4xl">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-none">
              Ready to <span className="text-accent-primary">Scale Up?</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
              <p className="text-lg md:text-xl font-medium leading-relaxed max-w-xl text-white/50">
                경영의 난제들, 이제 유니버랩의 전문가들과 함께 해결하세요.<br className="hidden md:block" />
                지속 가능한 성장을 위한 첫걸음을 시작할 때입니다.
              </p>
              <Link to="/contact" className="group flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full font-black text-lg tracking-tight hover:bg-accent-primary hover:text-white transition-all duration-500 shadow-2xl shadow-white/5 hover:shadow-accent-primary/20">
                프로젝트 문의하기
                <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" size={24} />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-4 space-y-8">
            <h3 className="text-3xl font-black text-white tracking-tighter">UNIVERLAB<span className="text-accent-primary">.</span></h3>
            <p className="text-[15px] leading-loose font-medium max-w-md">
              우리는 데이터와 경험을 기반으로<br />
              기업의 본질적인 경쟁력을 높이는<br />
              경영 컨설팅 파트너입니다.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8 border-b border-white/10 pb-4 inline-block">Consulting</h4>
              <ul className="space-y-4 text-[15px] font-medium">
                <li><Link to="/service" className="hover:text-accent-primary transition-colors">경영 진단</Link></li>
                <li><Link to="/service" className="hover:text-accent-primary transition-colors">수익 전략</Link></li>
                <li><Link to="/service" className="hover:text-accent-primary transition-colors">조직·HR 시스템</Link></li>
                <li><Link to="/service" className="hover:text-accent-primary transition-colors">자금 조달</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8 border-b border-white/10 pb-4 inline-block">Contact</h4>
              <ul className="space-y-4 text-[15px] font-medium">
                <li className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wider text-white/30 font-bold">Inquiry</span>
                  <a href="mailto:contact@univerlab.co.kr" className="text-white hover:text-accent-primary transition-colors hover:underline decoration-1 underline-offset-4 decoration-white/20">contact@univerlab.co.kr</a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wider text-white/30 font-bold">Office</span>
                  <span className="leading-relaxed">서울 성동구 뚝섬로13길 38<br />KT&G상상플래닛 6층</span>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wider text-white/30 font-bold">Tel</span>
                  <span>010-2339-9321</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8 border-b border-white/10 pb-4 inline-block">Legal</h4>
              <ul className="space-y-4 text-[15px] font-medium">
                <li><Link to="/privacy" className="hover:text-accent-primary transition-colors">개인정보처리방침</Link></li>
                <li><Link to="/policy" className="hover:text-accent-primary transition-colors">서비스 이용약관</Link></li>
              </ul>
              <div className="mt-8 text-[13px] leading-relaxed opacity-60">
                상호명: 유니버랩<br />
                대표: 곽현수<br />
                사업자등록번호: 659-03-03533
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[12px] font-bold tracking-widest uppercase opacity-40">
          <p>© 2024 UNIVERLAB. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span>Designed by Univerlab</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
