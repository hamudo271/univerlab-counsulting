import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const navItems = [
    { name: "회사 소개", path: "/company" },
    { name: "컨설팅 서비스", path: "/service" },
    { name: "컨설팅 성과", path: "/portfolio" },
    { name: "경영 인사이트", path: "/column" },
    { name: "서비스 플랜", path: "/pricing" },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? "bg-white/90 backdrop-blur-xl border-black/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.03)]" : "bg-transparent border-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className={`text-2xl font-black tracking-tighter z-50 transition-colors duration-300 ${scrolled || isOpen ? "text-accent-primary" : "text-white"}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          UNIVERLAB
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}
              className={`text-[15px] font-bold tracking-tight relative group transition-colors duration-300 ${scrolled ? "text-text-primary/80 hover:text-accent-primary" : "text-white/80 hover:text-white"}`}
            >
              {item.name}
              <span className={`absolute -bottom-1.5 left-0 w-0 h-[2px] bg-accent-primary transition-all duration-300 ease-out group-hover:w-full ${scrolled ? 'bg-accent-primary' : 'bg-white'}`} />
            </Link>
          ))}

          <Link to="/contact" className={`px-7 py-3 rounded-full text-[14px] font-bold transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg ${scrolled ? "bg-accent-primary text-white hover:bg-accent-primary/90 shadow-accent-primary/20" : "bg-white text-accent-primary hover:bg-gray-100 shadow-white/10"}`}>
            컨설팅 문의
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden z-50">
          <button className={`${scrolled || isOpen ? "text-text-primary" : "text-white"} transition-colors duration-300`} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div className={`fixed inset-0 bg-bg-primary z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden flex flex-col justify-center px-8 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
        <div className="flex flex-col space-y-6">
          {navItems.map((item, i) => (
            <Link key={item.path} to={item.path}
              className={`text-4xl font-black tracking-tight text-text-primary hover:text-accent-primary transition-all duration-300 transform ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              style={{ transitionDelay: `${i * 50}ms` }}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link to="/contact"
            className={`text-4xl font-black tracking-tight text-accent-primary mt-4 transition-all duration-300 transform ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            style={{ transitionDelay: `${navItems.length * 50}ms` }}
            onClick={() => setIsOpen(false)}
          >
            컨설팅 문의 →
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
