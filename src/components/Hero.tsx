'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, ShoppingBag } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax scrolling effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const rotateShoe = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const scaleShoe = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen bg-[#070708] overflow-hidden flex items-center pt-20"
    >
      {/* Background radial glow */}
      <motion.div
        style={{ y: yBg }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-orange-600/20 to-amber-500/20 blur-[120px] pointer-events-none"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#070708]/50 to-[#070708] pointer-events-none" />

      {/* Grid line overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-12 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            style={{ y: yText }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-zinc-300">
                Bộ Sưu Tập Sneaker 2026 Mới Nhất
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-sans tracking-tight text-white leading-[1.1]">
              Bước Đi Khẳng Định <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400">
                Phong Cách
              </span>
            </h1>

            {/* Description */}
            <p className="text-zinc-400 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Trải nghiệm sự êm ái vượt trội kết hợp ngôn ngữ thiết kế tối giản, hiện đại. LUXSTEP định hình lại phong cách thể thao cao cấp cho thế hệ trẻ năng động.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-full font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-orange-500/35 active:scale-95 transition-all duration-300"
              >
                <ShoppingBag className="w-4 h-4" />
                Mua Ngay
              </a>
              <a
                href="#collections"
                className="w-full sm:w-auto px-8 py-4 bg-zinc-900/80 border border-zinc-850 hover:bg-zinc-850 text-white rounded-full font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2 transition-all duration-300"
              >
                Xem Bộ Sưu Tập
                <ArrowRight className="w-4 h-4 text-orange-500" />
              </a>
            </div>

            {/* Floating Trust Indicators */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-zinc-900 max-w-md mx-auto lg:mx-0">
              <div>
                <h4 className="text-xl sm:text-2xl font-bold text-white font-mono">100%</h4>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Chính Hãng</p>
              </div>
              <div className="border-x border-zinc-900">
                <h4 className="text-xl sm:text-2xl font-bold text-white font-mono">30 Ngày</h4>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Đổi Trả Miễn Phí</p>
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-bold text-white font-mono">Giao Hỏa Tốc</h4>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Toàn Quốc</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Product */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-[300px] sm:h-[450px] lg:h-[600px]">
            {/* Background Circle Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center"
            >
              <div className="absolute inset-2 rounded-full border border-dashed border-zinc-800 animate-[spin_60s_linear_infinite]" />
              {/* Outer Text Circle */}
              <div className="absolute text-[9px] sm:text-xs text-orange-500/40 uppercase tracking-[0.25em] font-mono select-none pointer-events-none w-[110%] h-[110%] animate-[spin_40s_linear_infinite]">
                • PREMIUM PERFORMANCE • LUXURY SNEAKERS • LUXSTEP SPORT
              </div>
            </motion.div>

            {/* Huge Sneaker Image */}
            <motion.div
              style={{ rotate: rotateShoe, scale: scaleShoe }}
              initial={{ opacity: 0, y: 100, rotate: -25 }}
              animate={{ opacity: 1, y: 0, rotate: -15 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative z-10 w-full max-w-[280px] sm:max-w-[420px] drop-shadow-[0_25px_50px_rgba(239,68,68,0.25)] select-none pointer-events-none"
            >
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
                alt="LUXSTEP Neon Sneaker"
                className="w-full h-auto transform -scale-x-100"
              />
            </motion.div>

            {/* Interactive Badge: Sale Tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="absolute top-12 right-6 sm:right-12 z-20 bg-orange-600 border border-orange-500 text-white p-3.5 rounded-2xl shadow-lg shadow-orange-500/20 transform rotate-12 flex flex-col items-center"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider">Flash Sale</span>
              <span className="text-xl sm:text-2xl font-black font-mono">-50%</span>
            </motion.div>

            {/* Interactive Badge: Floating Spec */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute bottom-12 left-4 sm:left-8 z-20 bg-zinc-950/90 border border-zinc-800/80 backdrop-blur-md text-white p-3.5 px-5 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center">
                <span className="w-3.5 h-3.5 rounded-full bg-orange-500"></span>
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 uppercase tracking-widest font-mono">Đệm khí</p>
                <h5 className="text-xs sm:text-sm font-bold">Max Air Comfort</h5>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
