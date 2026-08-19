# FaqSection Specification

## Overview
- **Target file:** `src/components/FaqSection.tsx` (named export `FaqSection`, server component — native `<details>` needs no JS)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` ("Câu Hỏi Thường Gặp")
- **Interaction model:** click-driven via NATIVE `<details>/<summary>` — do NOT build a JS accordion. Items open independently (multiple can be open).

## Structure (each of the 7 items is identical)
```html
<section id="faq" class="px-6 py-24 max-w-4xl mx-auto">
  <h2 class="text-3xl sm:text-4xl font-extrabold text-center mb-12 text-[#2d2218]">Câu Hỏi Thường Gặp</h2>
  <div class="max-w-3xl mx-auto space-y-4">
    <details class="group bg-white rounded-2xl border-2 border-[#2d2218] shadow-[3px_3px_0px_#2d2218] overflow-hidden">
      <summary class="cursor-pointer px-6 py-5 font-bold text-[#2d2218] text-left flex items-center justify-between gap-4">
        <span>{question}</span>
        <span class="text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
      </summary>
      <div class="px-6 pb-5 text-[#6b5a4b] font-medium text-sm leading-relaxed border-t-2 border-dashed border-[#e5dcd3] pt-4">{answer}</div>
    </details>
    <!-- ×7 -->
  </div>
</section>
```

## Content (verbatim, in order) — use a typed const array `FaqItem[]` from `@/types/content`
1. **TaiVideoNhanh là gì?** — TaiVideoNhanh là nền tảng SaaS cho phép bạn tải video từ Douyin, TikTok, Xiaohongshu không có logo/watermark hoàn toàn miễn phí. Ngoài ra, hệ thống còn hỗ trợ tự động dịch và lồng tiếng Việt bằng trí tuệ nhân tạo (AI) với chi phí chỉ 3.000đ/video.
2. **Tải video có miễn phí không?** — Có! Tính năng tải video gốc (không logo, chất lượng cao) là hoàn toàn miễn phí, không giới hạn số lượng, không cần đăng ký tài khoản.
3. **Lồng tiếng AI hoạt động như thế nào?** — Hệ thống sử dụng AI của OpenAI để dịch nội dung từ tiếng Trung sang tiếng Việt, sau đó dùng công nghệ Text-to-Speech (TTS) của Vbee để tạo giọng đọc tiếng Việt tự nhiên và ghép vào video gốc. Toàn bộ quá trình diễn ra tự động chỉ trong 1-2 phút.
4. **Giá lồng tiếng là bao nhiêu?** — Mỗi video lồng tiếng có giá 3.000đ, không phân biệt độ dài. Khi đăng ký tài khoản mới, bạn được tặng ngay 10.000đ (tương đương 3 video miễn phí) để trải nghiệm.
5. **Tôi có thể nạp tiền bằng cách nào?** — Hiện tại TaiVideoNhanh hỗ trợ nạp tiền qua chuyển khoản ngân hàng (VietQR). Số dư được cộng tự động ngay sau khi hệ thống nhận được giao dịch.
6. **Video lồng tiếng có thể dùng cho mục đích gì?** — Bạn có thể dùng video đã lồng tiếng để đăng lên Facebook, TikTok, YouTube, Instagram phục vụ kinh doanh Affiliate Marketing, xây dựng Fanpage bán hàng, hoặc tạo nội dung cho kênh cá nhân.
7. **TaiVideoNhanh có hỗ trợ những nền tảng nào?** — Hiện tại hệ thống hỗ trợ tải video từ Douyin, TikTok, Xiaohongshu, Kuaishou, Weibo và Bilibili. Chúng tôi liên tục cập nhật thêm các nền tảng mới.

## States & Behaviors
- `group-open:rotate-45` rotates `+` → `×`-look when open, `transition-transform` animates it.
- No enter/exit animation on the answer panel (native instant reveal).

## Responsive
- h2 `text-3xl → sm:text-4xl`. Layout unchanged across breakpoints.
