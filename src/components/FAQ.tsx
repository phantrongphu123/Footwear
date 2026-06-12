'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'Giày LUXSTEP có cam kết chính hãng 100% không?',
    answer: 'Có, toàn bộ sản phẩm LUXSTEP đều được nhập khẩu nguyên chiếc hoặc phân phối trực tiếp từ xưởng gia công đạt chuẩn quốc tế, đi kèm hóa đơn và thẻ bảo hành chính hãng từ thương hiệu.'
  },
  {
    question: 'Tôi có được đổi size nếu mang không vừa chân không?',
    answer: 'LUXSTEP hỗ trợ đổi size miễn phí trong vòng 30 ngày kể từ lúc nhận hàng, áp dụng với sản phẩm chưa qua sử dụng, còn nguyên tem mác, hộp đựng và hóa đơn mua hàng.'
  },
  {
    question: 'Thời gian giao hàng mất khoảng bao lâu?',
    answer: 'Tại khu vực nội thành Hà Nội và TP.HCM, đơn hàng giao trong vòng 24h. Các tỉnh thành khác trên toàn quốc dao động từ 2-4 ngày làm việc. Quý khách được phép mở hộp kiểm tra giày trước khi thanh toán.'
  },
  {
    question: 'Thương hiệu có hỗ trợ thanh toán khi nhận hàng (COD) không?',
    answer: 'Có, LUXSTEP hỗ trợ đa dạng hình thức thanh toán: Ship COD thanh toán tiền mặt tại nhà, Chuyển khoản ngân hàng trực tuyến nhanh (QR Code), hoặc ví điện tử như MoMo, ZaloPay.'
  },
  {
    question: 'Sản phẩm giày được bảo hành trong thời gian bao lâu?',
    answer: 'Tất cả giày LUXSTEP đều được bảo hành keo, chỉ khâu và các chi tiết kỹ thuật trong vòng 6 tháng. Đổi mới hoàn toàn đối với lỗi nghiêm trọng phát sinh từ phía sản xuất trong 30 ngày đầu.'
  },
  {
    question: 'Làm thế nào để tôi chọn được size giày chính xác nhất?',
    answer: 'Bạn có thể xem bảng hướng dẫn chọn size chi tiết ở cuối trang hoặc liên hệ fanpage/số hotline để đội ngũ chăm sóc khách hàng tư vấn đo chiều dài bàn chân chuẩn nhất.'
  },
  {
    question: 'Shop có cửa hàng trưng bày offline để đến thử giày không?',
    answer: 'Hiện tại LUXSTEP tập trung bán hàng trực tuyến tối ưu chi phí để mang lại mức giá tốt nhất cho khách hàng. Tuy nhiên, shop hỗ trợ giao hàng thử đồ tận nhà, không vừa ý có thể đổi trả rất thuận tiện.'
  },
  {
    question: 'Tôi muốn hủy đơn hoặc đổi địa chỉ giao hàng thì làm thế nào?',
    answer: 'Vui lòng liên hệ trực tiếp số Hotline hỗ trợ 24/7 của chúng tôi hoặc nhắn tin qua Zalo/Fanpage càng sớm càng tốt để bộ phận vận hành cập nhật trước khi đơn hàng bàn giao cho đơn vị vận chuyển.'
  }
];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#0a0a0c] border-t border-zinc-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase font-extrabold tracking-[0.25em] text-orange-500">Hỏi đáp thường gặp</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
            Giải Đáp <span className="font-light text-zinc-500">Thắc Mắc</span>
          </h3>
          <p className="text-zinc-400 text-sm">
            Tổng hợp những câu hỏi và câu trả lời giúp bạn hiểu rõ hơn về chính sách và chất lượng dịch vụ của LUXSTEP.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-850/60 bg-zinc-900/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 text-white hover:bg-zinc-900/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span className="font-bold text-sm sm:text-base">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-orange-500' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 text-zinc-400 text-sm leading-relaxed border-t border-zinc-900/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
