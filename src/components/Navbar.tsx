'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Menu, X, Search, User, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { setIsOpen, cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang Chủ', href: '#home' },
    { name: 'Sản Phẩm', href: '#products' },
    { name: 'Bộ Sưu Tập', href: '#collections' },
    { name: 'Khuyến Mãi', href: '#promotion' },
    { name: 'Hỏi Đáp', href: '#faq' },
    { name: 'Liên Hệ', href: '#footer' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 py-4 shadow-lg'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <span className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-orange-500 font-sans group-hover:scale-105 transition-transform duration-300">
                LUXSTEP
              </span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs uppercase font-semibold tracking-widest text-zinc-400 hover:text-white transition-colors duration-300 relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* User Action Items */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-colors hidden sm:block"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-colors hidden sm:block"
                aria-label="User profile"
              >
                <User className="w-5 h-5" />
              </button>

              {/* Shopping Cart Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="p-2.5 text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full transition-all duration-300 relative flex items-center justify-center hover:scale-105"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-orange-600 to-amber-500 rounded-full text-[10px] font-bold font-mono flex items-center justify-center text-white border border-zinc-950"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* CTA Action */}
              <a
                href="#products"
                className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-white to-zinc-200 hover:from-orange-500 hover:to-amber-500 text-black hover:text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-500 active:scale-95 shadow-md shadow-white/5 hover:shadow-orange-500/20"
              >
                Mua Ngay
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-colors"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-md lg:hidden"
            />

            {/* Menu container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-0 top-0 bottom-0 z-30 w-4/5 max-w-sm bg-zinc-950 border-r border-zinc-900 p-8 flex flex-col justify-between text-white lg:hidden"
            >
              <div className="space-y-8 mt-16">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black tracking-widest uppercase">LUXSTEP</span>
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                </div>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-lg font-bold tracking-wider hover:text-orange-500 transition-colors py-2 border-b border-zinc-900"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4">
                <a
                  href="#products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-500 rounded-full text-center text-sm font-bold uppercase tracking-widest block"
                >
                  Mua Ngay
                </a>
                <div className="flex justify-center gap-6 text-zinc-500 text-xs py-2">
                  <a href="#" className="hover:text-white">VN</a>
                  <span>|</span>
                  <a href="#" className="hover:text-white">EN</a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
