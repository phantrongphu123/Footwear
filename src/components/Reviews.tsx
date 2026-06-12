'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

interface Review {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  date: string;
}

const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Trần Minh Hoàng',
    role: 'Freelancer, Hà Nội',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    rating: 5,
    content: 'Đôi Air Max Aura đi cực kỳ êm chân. Form giày ôm sát nhưng không hề bị bí bách. Dịch vụ chăm sóc khách hàng tư vấn size rất chính xác. Sẽ mua thêm đôi nữa cho bạn gái.',
    date: '02/06/2026'
  },
  {
    id: 'r2',
    name: 'Nguyễn Thùy Linh',
    role: 'Nhân viên Văn phòng, TP. HCM',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    rating: 5,
    content: 'Mới nhận giày lúc sáng, chiều xỏ đi làm luôn mà chân vẫn nhẹ tênh. Đế giày chống trơn trượt rất tốt. Thiết kế tối giản nên kết hợp với đồ công sở hay đồ đi chơi đều siêu hợp.',
    date: '10/06/2026'
  },
  {
    id: 'r3',
    name: 'Phạm Đức Anh',
    role: 'Sinh viên Đại học, Đà Nẵng',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    rating: 4.8,
    content: 'Hộp giày đóng gói siêu đẹp xịn mịn, mở ra có cả thiệp cảm ơn. Giày chạy nhẹ, êm, bám đường. Với tầm giá này thì chất lượng LUXSTEP hoàn toàn vượt trội so với các brand khác.',
    date: '28/05/2026'
  }
];

export const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase font-extrabold tracking-[0.25em] text-orange-500">Đánh giá thực tế</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Khách Hàng <span className="font-light text-zinc-500">Nói Gì Về Chúng Tôi</span>
          </h3>
          <p className="text-zinc-400 text-sm">
            Trải nghiệm thực tế từ những người đã sở hữu và đồng hành cùng LUXSTEP trên mọi nẻo đường.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-850/60 flex flex-col justify-between relative hover:border-zinc-750 transition-colors"
            >
              {/* Quote icon overlay */}
              <div className="absolute top-6 right-6 text-zinc-800">
                <Quote className="w-8 h-8" />
              </div>

              <div className="space-y-6 relative z-10">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(review.rating)
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-zinc-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-zinc-300 text-sm leading-relaxed font-light italic">
                  "{review.content}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-850/80">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border border-zinc-850"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{review.name}</h4>
                  <p className="text-xs text-zinc-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
