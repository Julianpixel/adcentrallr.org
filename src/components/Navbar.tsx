import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Music, Video, Users, Settings, ChevronRight } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLightBg, setIsLightBg] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    // Detect if we are on a page with a light background at the top
    setIsLightBg(window.location.pathname.includes('/nosotros'));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Horarios', href: '/horarios' },
    { name: 'Ministerios', href: '/ministerios' },
    { name: 'Galería', href: '/galeria' },
    { name: 'Contacto', href: '/contacto' },
  ];

  const platformLinks = [
    { name: 'Letras', href: '/letras', icon: Music },
    { name: 'Multimedia', href: '/multimedia', icon: Video },
    { name: 'Equipo', href: '/equipo', icon: Users },
  ];

  /* 
    Se utiliza un diseño flotante ("Pill Design") al hacer scroll.
    Se adapta automáticamente si la página inicial tiene fondo blanco (como /nosotros).
  */
  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
      isScrolled 
        ? 'py-4 px-4' 
        : 'py-8 px-4 sm:px-6 lg:px-8'
    }`}>
      <div 
        className={`w-full mx-auto transition-all duration-700 ${
          isScrolled 
            ? 'max-w-7xl apple-glass-dark rounded-full px-6 md:px-10 py-3 md:py-4 shadow-2xl border border-white/10' 
            : 'max-w-[90rem] bg-transparent px-4 md:px-8'
        }`}
      >
        <div className="w-full flex justify-between items-center relative z-50">
          
          {/* Logo Institucional Adaptable */}
          <a href="/" className="flex items-center z-50 group">
            <img 
              src="/logos/1.png" 
              alt="Asamblea Central" 
              className={`w-auto object-contain transition-all duration-500 ease-out group-hover:scale-[1.03] drop-shadow-lg ${
                isScrolled ? 'h-12 md:h-14 brightness-0 invert' : `h-16 md:h-20 ${isLightBg ? 'brightness-100' : 'brightness-0 invert'}`
              }`}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', `<span class="font-black text-2xl md:text-3xl tracking-tight uppercase ${isScrolled || !isLightBg ? 'text-white' : 'text-brand-navy'}">Asamblea <span class="text-brand-gold">Central</span></span>`);
              }}
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className={`relative text-[12px] uppercase font-bold tracking-[0.15em] transition-colors duration-300 group overflow-hidden py-2 ${
                  !isScrolled && isLightBg ? 'text-brand-navy hover:text-brand-gold' : 'text-white/80 hover:text-brand-gold'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"></span>
              </a>
            ))}
          </div>

          {/* Individual Platform Links (Desktop) */}
          <div className="hidden md:flex items-center gap-3 ml-6">
            {platformLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className={`p-2.5 rounded-xl transition-all duration-300 flex items-center gap-2 group ${
                  isScrolled || !isLightBg 
                    ? 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white' 
                    : 'bg-brand-navy/5 text-brand-navy/70 hover:bg-brand-navy/10 hover:text-brand-navy'
                }`}
                title={link.name}
              >
                <link.icon size={18} strokeWidth={2} />
                <span className="text-[10px] uppercase font-black tracking-widest hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{link.name}</span>
              </a>
            ))}
            
            <div className={`w-px h-6 mx-2 ${isScrolled || !isLightBg ? 'bg-white/10' : 'bg-brand-navy/10'}`} />
            
            <a 
              href="/admin"
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                isScrolled || !isLightBg 
                  ? 'bg-brand-gold/10 text-brand-gold hover:bg-brand-gold/20' 
                  : 'bg-brand-gold/5 text-brand-gold hover:bg-brand-gold/15'
              }`}
              title="Panel de Control"
            >
              <Settings size={18} strokeWidth={2.5} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center z-50">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`focus:outline-none transition-colors p-2 hover:text-brand-gold ${!isScrolled && isLightBg ? 'text-brand-navy' : 'text-white'}`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Full Screen Overlay Inmersivo) */}
      <div 
        className={`md:hidden fixed inset-0 w-full h-screen bg-brand-navy-dark/95 backdrop-blur-2xl transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-40 ${
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 p-4">
          {navLinks.map((link, index) => (
            <a 
              key={link.name}
              href={link.href}
              className={`text-3xl font-black text-white hover:text-brand-gold transition-all duration-500 hover:scale-110 tracking-tight`}
              style={{ transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          
          <div className="mt-8 w-full px-8">
            <div className="h-px w-full bg-white/10 mb-8" />
            <div className="grid grid-cols-2 gap-4">
              {platformLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/5 border border-white/10 active:scale-95 transition-all text-center"
                >
                  <link.icon size={20} className="text-brand-gold" />
                  <span className="text-[10px] font-black uppercase tracking-tight text-white/80">{link.name}</span>
                </a>
              ))}
              <a 
                href="/admin"
                className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-brand-gold/10 border border-brand-gold/20 active:scale-95 transition-all text-center"
              >
                <Settings size={20} className="text-brand-gold" />
                <span className="text-[10px] font-black uppercase tracking-tight text-white/80">Admin</span>
              </a>
            </div>
          </div>
          
          <div className="mt-10 w-12 h-[1px] bg-brand-gold/30"></div>
          <p className="text-white/40 uppercase tracking-[0.2em] font-medium text-[10px] mt-4">Gestión Institucional</p>
        </div>
      </div>
    </nav>
  );
};
