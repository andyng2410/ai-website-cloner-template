import type { Metadata } from "next";
import "./escbase.css";

export const metadata: Metadata = {
  title: "Escbase - Template tạo Video Viral",
  description:
    "Escbase là ứng dụng và template tạo video ngắn bằng AI: tạo kịch bản, quản lý scene, render video và chuẩn bị upload TikTok/Reels/Shorts, YouTube/Facebook.",
  metadataBase: new URL("https://escbase.xyz"),
  alternates: {
    canonical: "/",
    languages: { vi: "/", en: "/en/", "x-default": "/" },
  },
  icons: {
    icon: { url: "/seo/logo-escbase.ico", type: "image/x-icon" },
  },
  openGraph: {
    title: "Escbase - Template tạo Video Viral",
    description:
      "Escbase giúp creator tạo, xem trước, render và chuẩn bị đăng video ngắn bằng workflow AI.",
    url: "https://escbase.xyz/",
    type: "website",
    images: [
      {
        url: "https://static.escbase.xyz/assets/og-image.jpg?v=5",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
        <link rel="preconnect" href="https://static.escbase.xyz" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
