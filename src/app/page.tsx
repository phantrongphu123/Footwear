'use client';

import React from 'react';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BestSellers } from '@/components/BestSellers';
import { Collection } from '@/components/Collection';
import { Features } from '@/components/Features';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Reviews } from '@/components/Reviews';
import { Promotion } from '@/components/Promotion';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';

export default function Home() {
  return (
    <CartProvider>
      <div className="relative min-h-screen bg-[#070708] text-white flex flex-col font-sans select-none antialiased">
        {/* Core Components */}
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          <BestSellers />
          <Collection />
          <Features />
          <WhyChooseUs />
          <Reviews />
          <Promotion />
          <FAQ />
          <CTA />
        </main>

        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

