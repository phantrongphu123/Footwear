'use client';

import React from 'react';
import { ShieldCheck, Truck, Sparkles, Layers, Activity, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  {
    icon: Sparkles,
    title: 'Chất Liệu Cao Cấp',
    desc: 'Lớp da và sợi dệt tinh tuyển từ các nhà sản xuất hàng đầu thế giới, bền bỉ và dễ vệ sinh.'
  },
  {
    icon: Layers,
    title: 'Thiết Kế Thời Trang',
    desc: 'Thiết kế tối giản sang trọng pha lẫn nét thể thao cá tính, dễ phối đồ mọi hoàn cảnh.'
  },
  {
    icon: Activity,
    title: 'Đế Chống Trượt',
    desc: 'Công nghệ đế đúc từ cao su thiên nhiên gia tăng độ ma sát bám đường cực tốt, an toàn di chuyển.'
  },
  {
    icon: Sparkles, // Or custom cushion icon
    title: 'Êm Chân Cả Ngày',
    desc: 'Hệ thống đệm lót memory foam kết hợp đệm khí hấp thụ lực chấn động, thoải mái đi lại.'
  },
  {
    icon: ShieldCheck,
    title: 'Bảo Hành Chính Hãng',
    desc: 'Cam kết đổi mới lỗi từ nhà sản xuất trong 30 ngày, bảo hành kỹ thuật keo chỉ lên tới 6 tháng.'
  },
  {
    icon: Truck,
    title: 'Giao Hàng Toàn Quốc',
    desc: 'Giao hàng nhanh từ 1-3 ngày làm việc. Được mở hộp kiểm tra thử giày trước khi thanh toán.'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0c] border-y border-zinc-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase font-extrabold tracking-[0.25em] text-orange-500">Lợi thế LUXSTEP</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Trải Nghiệm <span className="font-light text-zinc-500">Sự Khác Biệt</span>
          </h3>
          <p className="text-zinc-400 text-sm">
            Hội tụ đầy đủ những công nghệ nâng niu bàn chân tiên tiến nhất cùng chuẩn mực thiết kế hàng đầu.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-850/60 hover:border-zinc-700/80 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/[0.02]"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600/10 to-amber-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
