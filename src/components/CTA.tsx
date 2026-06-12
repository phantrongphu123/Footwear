'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const CTA: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Cảm ơn bạn! LUXSTEP đã nhận email đăng ký ưu đãi: ${email}`);
      setEmail('');
    }
  };

  return (
    <section className="py-24 bg-[#070708] relative overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-orange-600/10 to-amber-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="rounded-[2.5rem] bg-zinc-900/40 border border-zinc-850 p-8 sm:p-12 lg:p-16 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-850">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">Nhận Ưu Đãi Độc Quyền</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-tight">
            Khám Phá Bộ Sưu Tập Mới Nhất <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Ngay Hôm Nay</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Đăng ký email ngay để nhận voucher giảm giá 10% cho đơn hàng đầu tiên của bạn và cập nhật sớm nhất các bộ sưu tập giới hạn của LUXSTEP.
          </p>

          {/* Email Capture Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-4">
            <input
              type="email"
              placeholder="Nhập địa chỉ email của bạn..."
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 bg-zinc-950/80 border border-zinc-850 rounded-full text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold uppercase text-xs tracking-widest rounded-full hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 transition-all duration-300 whitespace-nowrap"
            >
              Đăng ký ngay
            </button>
          </form>

          {/* Direct Shop Link */}
          <div className="pt-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-500 hover:text-orange-400 transition-colors"
            >
              Hoặc bắt đầu mua sắm ngay
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
