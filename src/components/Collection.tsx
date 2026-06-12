'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  gridSpan: string;
}

const COLLECTIONS: CollectionItem[] = [
  {
    id: 'c1',
    title: 'Sneaker Collection',
    subtitle: 'Năng động & Phá cách',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop',
    gridSpan: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 'c2',
    title: 'Running Collection',
    subtitle: 'Bứt phá mọi giới hạn',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop',
    gridSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'c3',
    title: 'Streetwear Collection',
    subtitle: 'Đậm chất thời trang đường phố',
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=800&auto=format&fit=crop',
    gridSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'c4',
    title: 'Luxury Collection',
    subtitle: 'Đẳng cấp & Sang trọng',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop',
    gridSpan: 'md:col-span-2 md:row-span-1'
  }
];

export const Collection: React.FC = () => {
  return (
    <section id="collections" className="py-24 bg-[#070708] relative">
      {/* Background light glow */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-orange-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase font-extrabold tracking-[0.25em] text-orange-500">Khám phá danh mục</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Bộ Sưu Tập <span className="font-light text-zinc-500">Độc Quyền</span>
          </h3>
          <p className="text-zinc-400 text-sm">
            Mỗi bộ sưu tập mang một bản sắc độc bản, đồng hành cùng bạn khẳng định phong cách thời trang riêng biệt.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px] sm:auto-rows-[360px]">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950/40 ${col.gridSpan}`}
            >
              {/* Image with zoom and darkening overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              </div>

              {/* Text / Actions Card */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-end gap-4">
                  <div className="space-y-1.5">
                    <h4 className="text-xl sm:text-2xl font-extrabold text-white tracking-wide">
                      {col.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-300 font-light">
                      {col.subtitle}
                    </p>
                  </div>

                  {/* Circular Button Link */}
                  <div className="w-12 h-12 bg-white/10 group-hover:bg-orange-500 border border-white/10 hover:border-transparent rounded-full flex items-center justify-center backdrop-blur-md text-white group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
