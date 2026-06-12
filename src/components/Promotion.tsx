'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const Promotion: React.FC = () => {
  // Target time: 24h from mount for demonstration
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => String(time).padStart(2, '0');

  return (
    <section id="promotion" className="py-20 bg-[#070708] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Card */}
        <div className="relative rounded-[3rem] bg-gradient-to-r from-orange-600 to-amber-600 border border-orange-500/20 overflow-hidden shadow-2xl p-8 sm:p-12 lg:p-20">
          
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.15)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0.15)_75%,transparent_75%,transparent)] bg-[size:40px_40px] opacity-10 pointer-events-none" />
          <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-yellow-400/20 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Promotion Info */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left text-white">
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10">
                <Flame className="w-5 h-5 text-yellow-300 animate-bounce" />
                <span className="text-xs font-black uppercase tracking-widest text-yellow-200">Flash Sale Bùng Nổ</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-none tracking-tight">
                Ưu Đãi Đặc Biệt <br />
                <span className="text-yellow-300">Giảm Đến 50%</span>
              </h2>

              <p className="text-white/80 text-sm sm:text-base font-light max-w-lg mx-auto lg:mx-0">
                Cơ hội sở hữu những mẫu giày đẳng cấp với mức giá tốt nhất trong năm. Áp dụng cho các sản phẩm trong danh sách Flash Sale.
              </p>

              {/* Promo Trust Icons */}
              <div className="grid grid-cols-3 gap-4 pt-6 max-w-md mx-auto lg:mx-0 border-t border-white/10">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
                  <Truck className="w-5 h-5 text-yellow-300" />
                  <span className="text-[11px] font-bold">Miễn Phí Vận Chuyển</span>
                </div>
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1 border-x border-white/10">
                  <RefreshCw className="w-5 h-5 text-yellow-300" />
                  <span className="text-[11px] font-bold">Đổi Trả 30 Ngày</span>
                </div>
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
                  <ShieldCheck className="w-5 h-5 text-yellow-300" />
                  <span className="text-[11px] font-bold">Bảo Hành Keo Chỉ</span>
                </div>
              </div>
            </div>

            {/* Right Column: Countdown Clock & CTA */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="bg-black/30 border border-white/10 backdrop-blur-md p-8 rounded-3xl w-full max-w-sm space-y-6 text-center text-white">
                <h4 className="text-xs uppercase font-extrabold tracking-widest text-yellow-200">Thời gian còn lại</h4>
                
                {/* Clock Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-center">
                    <span className="text-3xl font-black font-mono tracking-tight text-white">
                      {formatTime(timeLeft.hours)}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-white/50 mt-1">Giờ</span>
                  </div>
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-center">
                    <span className="text-3xl font-black font-mono tracking-tight text-white">
                      {formatTime(timeLeft.minutes)}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-white/50 mt-1">Phút</span>
                  </div>
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-4 flex flex-col justify-center">
                    <span className="text-3xl font-black font-mono tracking-tight text-yellow-400">
                      {formatTime(timeLeft.seconds)}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-white/50 mt-1">Giây</span>
                  </div>
                </div>

                {/* Stock Indicator */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs text-white/60">
                    <span>Đã bán: 78%</span>
                    <span>Còn lại: 22 đôi</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
                    <div className="w-[78%] h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full" />
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href="#products"
                  className="w-full py-4 bg-white text-black font-bold uppercase text-xs tracking-widest rounded-full flex items-center justify-center gap-2 hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-500/10 active:scale-95 transition-all duration-300"
                >
                  Mua Ngay Flash Sale
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
