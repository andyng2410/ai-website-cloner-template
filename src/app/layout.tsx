import type { Metadata } from "next";
import "./globals.css";

const siteTitle =
  "TaiVideoNhanh - Nền Tảng Tải & Lồng Tiếng Xây Kênh Nhanh, Tiện, Rẻ";
const ogDescription =
  "Tải video không logo & Lồng tiếng AI tiếng Việt siêu tốc. Đăng ký ngay hôm nay để nhận 10.000đ trải nghiệm miễn phí!";

export const metadata: Metadata = {
  metadataBase: new URL("https://taivideonhanh.com"),
  title: siteTitle,
  description:
    "Nền tảng Tải video Douyin/TikTok/Xiaohongshu không logo và Lồng tiếng AI tiếng Việt tự động 30s. Giải pháp xây kênh bán hàng & Affiliate siêu nhanh, tiện, rẻ.",
  icons: {
    icon: [{ url: "/seo/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    url: "https://taivideonhanh.com/",
    title: siteTitle,
    description: ogDescription,
    images: [
      {
        url: "/seo/og-image.jpg",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: ogDescription,
    images: ["/seo/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
