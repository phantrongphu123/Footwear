'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  category: string;
  tag?: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'LUXSTEP Air Max Aura',
    price: 1850000,
    originalPrice: 3700000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    rating: 5,
    category: 'sneaker',
    tag: 'Bán chạy nhất'
  },
  {
    id: 'p2',
    name: 'LUXSTEP Neon Street',
    price: 2100000,
    originalPrice: 4200000,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop',
    rating: 5,
    category: 'sneaker',
    tag: 'Hàng mới'
  },
  {
    id: 'p3',
    name: 'LUXSTEP Classic Suede',
    price: 1950000,
    originalPrice: 3900000,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    category: 'luxury',
    tag: 'Được yêu thích'
  },
  {
    id: 'p4',
    name: 'LUXSTEP Pastel Cloud',
    price: 1650000,
    originalPrice: 3300000,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    category: 'sneaker',
    tag: 'Hot Deal'
  },
  {
    id: 'p5',
    name: 'LUXSTEP Dark Carbon',
    price: 2450000,
    originalPrice: 4900000,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop',
    rating: 5,
    category: 'running',
    tag: 'Limited'
  },
  {
    id: 'p6',
    name: 'LUXSTEP Luxe Runner',
    price: 2200000,
    originalPrice: 4400000,
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    category: 'running',
    tag: 'Thịnh hành'
  }
];

export const BestSellers: React.FC = () => {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('all');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProducts = activeTab === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeTab);

  const tabs = [
    { id: 'all', label: 'Tất cả' },
    { id: 'sneaker', label: 'Sneakers' },
    { id: 'running', label: 'Running' },
    { id: 'luxury', label: 'Luxury' }
  ];

  return (
    <section id="products" className="py-24 bg-[#0a0a0c] border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-xl">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.25em] text-orange-500">Sản phẩm nổi bật</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Best Sellers <span className="font-light text-zinc-500">Từ LUXSTEP</span>
            </h3>
            <p className="text-sm text-zinc-400">
              Sở hữu ngay những siêu phẩm sneaker được giới mộ điệu thời trang săn đón nhiều nhất trong tuần qua.
            </p>
          </div>
          
          {/* Tab Filters */}
          <div className="flex bg-zinc-900/60 p-1.5 rounded-full border border-zinc-850 self-start md:self-auto overflow-x-auto max-w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-3xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-zinc-850 hover:border-zinc-750/80 transition-all duration-500 overflow-hidden flex flex-col h-full hover:shadow-2xl hover:shadow-orange-500/5"
            >
              {/* Product Badge */}
              {product.tag && (
                <div className="absolute top-4 left-4 z-10 bg-zinc-950/80 border border-zinc-850 text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider font-mono">
                  {product.tag}
                </div>
              )}

              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-zinc-950/80 border border-zinc-850 text-zinc-400 hover:text-white transition-all active:scale-90"
              >
                <Heart className={`w-4 h-4 transition-colors ${favorites[product.id] ? 'fill-red-500 text-red-500' : ''}`} />
              </button>

              {/* Product Image */}
              <div className="h-64 sm:h-72 bg-gradient-to-b from-zinc-950/50 to-zinc-900/25 flex items-center justify-center p-6 overflow-hidden relative">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-radial-gradient from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700 ease-out"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(product.rating)
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-zinc-700'
                        }`}
                      />
                    ))}
                    <span className="text-[10px] text-zinc-500 font-bold font-mono ml-1">
                      {product.rating}
                    </span>
                  </div>

                  {/* Name */}
                  <h4 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                    {product.name}
                  </h4>
                </div>

                <div className="flex items-center justify-between pt-2">
                  {/* Price */}
                  <div className="flex flex-col">
                    <span className="text-xs line-through text-zinc-500 font-mono">
                      {product.originalPrice.toLocaleString('vi-VN')}₫
                    </span>
                    <span className="text-lg font-black text-white font-mono tracking-tight">
                      {product.price.toLocaleString('vi-VN')}₫
                    </span>
                  </div>

                  {/* Add To Cart */}
                  <button
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      size: '42' // Standard mock size
                    })}
                    className="p-3 bg-white hover:bg-gradient-to-r hover:from-orange-600 hover:to-amber-500 text-black hover:text-white rounded-2xl shadow-lg active:scale-95 transition-all duration-300"
                    aria-label="Add to cart"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
