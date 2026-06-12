'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, ShoppingBag, Heart } from 'lucide-react';

interface Stat {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
  desc: string;
}

const STATS: Stat[] = [
  {
    icon: Users,
    value: '50.000+',
    label: 'Khách hàng',
    desc: 'Tin dùng sản phẩm LUXSTEP trên toàn quốc.'
  },
  {
    icon: ShoppingBag,
    value: '10.000+',
    label: 'Đơn hàng',
    desc: 'Được đóng gói giao đi thành công hàng tháng.'
  },
  {
    icon: Award,
    value: '4.9 / 5',
    label: 'Đánh giá',
    desc: 'Sao trung bình từ các diễn đàn thời trang giày.'
  },
  {
    icon: Heart,
    value: '99%',
    label: 'Hài lòng',
    desc: 'Tỷ lệ khách hàng đánh giá hài lòng sau mua.'
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-[#070708] relative overflow-hidden">
      {/* Decorative background visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-orange-600/5 to-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase font-extrabold tracking-[0.25em] text-orange-500">Tại sao chọn LUXSTEP</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Những Con Số <span className="font-light text-zinc-500">Biết Nói</span>
          </h3>
          <p className="text-zinc-400 text-sm">
            Hành trình xây dựng thương hiệu dựa trên chất lượng thật, trải nghiệm thật và sự tận tâm tuyệt đối.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center p-8 rounded-3xl bg-zinc-900/20 border border-zinc-900 hover:border-zinc-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-orange-500 mx-auto mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-black font-mono text-white mb-2 tracking-tight">
                  {stat.value}
                </div>
                <h4 className="text-sm font-bold text-zinc-200 mb-1">{stat.label}</h4>
                <p className="text-xs text-zinc-500 leading-relaxed max-w-[200px] mx-auto">{stat.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
