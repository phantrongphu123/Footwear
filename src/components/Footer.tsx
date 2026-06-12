'use client';

import React from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-[#050506] border-t border-zinc-900 text-zinc-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-widest text-white uppercase font-sans">
                LUXSTEP
              </span>
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
            </div>
            <p className="text-sm font-light leading-relaxed">
              Trang thông tin mua sắm chính thức của LUXSTEP. Cung cấp dòng sản phẩm giày thể thao, sneaker cao cấp hàng đầu Việt Nam.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 bg-zinc-900 hover:bg-orange-600 hover:text-white rounded-full transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-zinc-900 hover:bg-orange-600 hover:text-white rounded-full transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-zinc-900 hover:bg-orange-600 hover:text-white rounded-full transition-colors" aria-label="TikTok">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.07-2.88-.53-4.07-1.39-.23-.17-.45-.36-.66-.55v7.26c.03 2.16-.76 4.38-2.43 5.76-1.72 1.48-4.2 1.96-6.38 1.34-2.58-.69-4.7-2.97-5.06-5.63-.56-3.4 1.37-6.9 4.67-7.85.86-.26 1.76-.32 2.65-.24v4.01c-.88-.13-1.84.03-2.54.62-.84.66-1.12 1.84-.77 2.84.38 1.19 1.65 2.01 2.9 1.8 1.25-.1 2.37-1.16 2.45-2.42.04-1.92.01-11.49.01-13.43z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-zinc-900 hover:bg-orange-600 hover:text-white rounded-full transition-colors" aria-label="Zalo">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">Liên Hệ</h4>
            <ul className="space-y-3 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span>123 Đường Lê Lợi, Bến Nghé, Quận 1, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Hotline: 1900 6789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Email: contact@luxstep.vn</span>
              </li>
            </ul>
          </div>

          {/* Shopping Policies */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">Chính Sách</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách vận chuyển</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo hành và đổi trả</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">Bộ Sưu Tập</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#products" className="hover:text-white transition-colors">Sneaker Năng Động</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Running Chuyên Nghiệp</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Streetwear Cá Tính</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Luxury Sang Trọng</a></li>
            </ul>
          </div>

        </div>

        {/* Lower Footer (Copyright) */}
        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-zinc-650">
          <p>© {new Date().getFullYear()} LUXSTEP. Bảo lưu mọi quyền.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Quy chế hoạt động</a>
            <a href="#" className="hover:text-white transition-colors">Bản đồ trang</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
