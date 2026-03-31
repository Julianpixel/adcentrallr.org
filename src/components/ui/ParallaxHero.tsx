import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const ParallaxHero = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yImage = useTransform(scrollY, [0, 1000], [0, 300]);
  const yText = useTransform(scrollY, [0, 1000], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);
  
  return (
    <div className="relative w-full h-[100vh] min-h-[700px] flex justify-center items-center overflow-hidden mesh-bg-navy bg-brand-navy-dark pt-16">
      
      {/* Background Decorative Serif Text */}
      <motion.div 
        className="bg-text-serif top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 text-white"
        style={{ y: yImage }}
      >
        GLORIA
      </motion.div>

      {/* Hero Image Container (Full Screen) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img 
          src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop" 
          alt="Atmósfera de Adoración" 
          className="w-full h-[120%] object-cover object-center"
          style={{ y: yImage }}
        />
        {/* Navy/Gold Overlay Blend */}
        <div className="absolute inset-0 bg-brand-navy-dark/70 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-transparent to-brand-navy-dark/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/80 via-transparent to-brand-navy-dark/80"></div>
      </div>

      {/* Content Central */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-6xl mx-auto -mt-20"
        style={{ y: yText, opacity: opacityText }}
      >
        <motion.div 
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 apple-glass-dark text-brand-gold-light px-6 py-2 rounded-full font-medium tracking-widest uppercase text-xs mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold blur-[1px] animate-pulse"></span>
          Bienvenido a tu Casa
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black text-white mb-6 tracking-tighter leading-[0.95] text-glow"
        >
          Un Lugar Para <br/>
          <span className="gradient-gold-text font-serif italic font-normal px-2 pr-6">Encontrar a Dios</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          Somos una familia de fe apasionada por Su presencia, dedicada a amar a la comunidad y transformar vidas en La Romana.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row justify-center items-center gap-5"
        >
          <a href="/horarios" className="relative group overflow-hidden bg-white text-brand-navy-dark px-10 py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all hover:scale-105 duration-300">
            <span className="relative z-10 group-hover:text-brand-navy transition-colors">Planea tu Visita</span>
            <div className="absolute inset-0 bg-brand-gold/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 rounded-full"></div>
          </a>
          <a href="/nosotros" className="group apple-glass text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider text-sm hover:bg-white/20 transition-all duration-300">
            Nuestra Historia
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ opacity: opacityText }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-medium">Descubre</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden relative">
          <motion.div 
            className="w-full h-1/2 bg-brand-gold absolute top-0"
            animate={{ 
              top: ['-50%', '150%'] 
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>
      </motion.div>

    </div>
  );
};
