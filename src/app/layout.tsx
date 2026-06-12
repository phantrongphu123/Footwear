import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXSTEP | Bước Đi Khẳng Định Phong Cách - Giày Sneaker Cao Cấp",
  description: "Khám phá bộ sưu tập giày sneaker, giày thể thao và phụ kiện thời trang cao cấp tại LUXSTEP. Thiết kế hiện đại, chất liệu thượng hạng, bảo hành 6 tháng, giao hàng toàn quốc.",
  openGraph: {
    title: "LUXSTEP | Bước Đi Khẳng Định Phong Cách",
    description: "Thương hiệu giày sneaker & thể thao cao cấp. Giảm giá đến 50% hôm nay.",
    url: "https://luxstep.vn",
    siteName: "LUXSTEP",
    locale: "vi_VN",
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              "name": "LUXSTEP",
              "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
              "@id": "https://luxstep.vn/#store",
              "url": "https://luxstep.vn",
              "telephone": "19006789",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Đường Lê Lợi, Bến Nghé, Quận 1",
                "addressLocality": "Hồ Chí Minh",
                "postalCode": "700000",
                "addressCountry": "VN"
              }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
