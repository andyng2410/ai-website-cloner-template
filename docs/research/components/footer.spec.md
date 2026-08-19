# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx` (named export `Footer`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` (bottom)
- **Interaction model:** static + link hovers.

## Verbatim HTML
```html
<footer class="px-6 py-12 bg-[#2d2218] text-[#d9cfc5]">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
    <div>
      <div class="flex items-center gap-2 mb-4">
        <span class="text-2xl">🎬</span>
        <span class="font-bold text-xl text-white">TaiVideoNhanh</span>
      </div>
      <p class="text-sm leading-relaxed">Nền tảng tải video không logo và lồng tiếng AI tiện dụng, hiệu quả. Giải pháp tối ưu cho nhà sáng tạo nội dung, Affiliate Marketer và người xây kênh.</p>
    </div>
    <div>
      <h4 class="font-bold text-white mb-4">Tính Năng</h4>
      <ul class="space-y-2 text-sm">
        <li><a class="hover:text-white transition-colors" href="/tai-video-douyin-khong-logo">Tải video Douyin không logo</a></li>
        <li><a class="hover:text-white transition-colors" href="/tai-video-tiktok-khong-logo">Tải video TikTok không watermark</a></li>
        <li><a class="hover:text-white transition-colors" href="/tai-video-xiaohongshu">Tải video Xiaohongshu chất lượng cao</a></li>
        <li><a class="hover:text-white transition-colors" href="/tai-video-kuaishou-khong-logo">Tải video Kuaishou không logo</a></li>
        <li><a class="hover:text-white transition-colors" href="/tai-video-bilibili">Tải video Bilibili HD</a></li>
        <li><a class="hover:text-white transition-colors" href="/tai-video-facebook-hd">Tải video Facebook HD</a></li>
        <li><a class="hover:text-white transition-colors" href="/tai-video-youtube">Tải video YouTube MP4</a></li>
        <li><a class="hover:text-white transition-colors" href="/viet-hoa-anh-xiaohongshu">Việt hóa ảnh Xiaohongshu AI</a></li>
        <li>Lồng tiếng Việt tự động bằng AI</li>
        <li>Tạo phụ đề tiếng Việt tự động</li>
      </ul>
    </div>
    <div>
      <h4 class="font-bold text-white mb-4">Liên Kết</h4>
      <ul class="space-y-2 text-sm">
        <li><a href="#features" class="hover:text-white transition-colors">Tính năng</a></li>
        <li><a href="#pricing" class="hover:text-white transition-colors">Bảng giá</a></li>
        <li><a href="#how" class="hover:text-white transition-colors">Cách hoạt động</a></li>
        <li><a class="hover:text-white transition-colors" href="/login">Đăng nhập / Đăng ký</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t border-[#4a3b2c] pt-8 text-center text-sm">
    <p>© 2026 TaiVideoNhanh.com — Công cụ tiện dụng, hiệu quả giúp bạn xây kênh dễ dàng.</p>
  </div>
</footer>
```

## Conversion notes
- Note logo emoji here is 🎬 (different from navbar's 🎥).
- Last two "Tính Năng" items are plain `<li>` text without links — keep that.
- Copyright dash is an em-dash `—`.

## States & Behaviors
- Links `hover:text-white transition-colors`.

## Responsive
- Grid 1 col → `md:grid-cols-3`.
