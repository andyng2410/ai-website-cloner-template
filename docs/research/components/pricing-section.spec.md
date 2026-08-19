# PricingSection Specification

## Overview
- **Target file:** `src/components/PricingSection.tsx` (named export `PricingSection`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` ("Bảng Giá Đơn Giản")
- **Interaction model:** static + button hovers.

## Verbatim HTML
```html
<section id="pricing" class="px-6 py-20 max-w-5xl mx-auto">
  <h2 class="text-3xl sm:text-5xl font-extrabold text-center mb-4 tracking-tight text-[#2d2218]">Bảng Giá Đơn Giản</h2>
  <p class="text-[#6b5a4b] font-medium text-lg text-center mb-16 max-w-2xl mx-auto">Thanh toán theo mức sử dụng, không cần gói cước cố định hàng tháng.</p>
  <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
    <div class="bg-white p-8 rounded-[2rem] border-[3px] border-[#2d2218] shadow-[8px_8px_0px_#2d2218] flex flex-col">
      <h3 class="text-2xl font-black text-[#2d2218] mb-2">Tải Video Gốc</h3>
      <div class="text-[#6b5a4b] font-medium mb-6">Dành cho nhu cầu cơ bản</div>
      <div class="text-5xl font-black text-[#2d2218] mb-8">0đ <span class="text-lg font-medium text-[#8b7a6b]">/ video</span></div>
      <ul class="space-y-4 mb-8 flex-1">
        <li class="flex items-start gap-3 font-medium text-[#4a3b2c]"><span class="text-[#f6a287] font-black">✓</span> Tải không có logo/watermark</li>
        <li class="flex items-start gap-3 font-medium text-[#4a3b2c]"><span class="text-[#f6a287] font-black">✓</span> Chất lượng cao nhất</li>
        <li class="flex items-start gap-3 font-medium text-[#4a3b2c]"><span class="text-[#f6a287] font-black">✓</span> Hỗ trợ 5+ nền tảng</li>
        <li class="flex items-start gap-3 font-medium text-[#4a3b2c]"><span class="text-[#f6a287] font-black">✓</span> Không giới hạn số lượng</li>
      </ul>
      <a href="#" class="text-center w-full bg-[#fdf9f1] text-[#2d2218] px-6 py-4 rounded-xl font-bold border-2 border-[#2d2218] hover:bg-[#e5dcd3] transition-colors">Dùng Ngay</a>
    </div>
    <div class="bg-[#2d2218] text-white p-8 rounded-[2rem] border-[3px] border-[#2d2218] shadow-[8px_8px_0px_#f6a287] flex flex-col relative transform md:-translate-y-4">
      <div class="absolute -top-4 right-8 bg-[#f6a287] text-[#2d2218] px-4 py-1 rounded-full text-sm font-black border-2 border-[#2d2218] transform rotate-3">ĐƯỢC ƯA CHUỘNG</div>
      <h3 class="text-2xl font-black mb-2 text-white">Lồng Tiếng AI</h3>
      <div class="text-[#a89b8d] font-medium mb-6">Dành cho người kiếm tiền online</div>
      <div class="text-5xl font-black mb-8 text-white">3.000đ <span class="text-lg font-medium text-[#a89b8d]">/ video</span></div>
      <ul class="space-y-4 mb-8 flex-1">
        <li class="flex items-start gap-3 font-medium text-[#d9cfc5]"><span class="text-[#a2d5c6] font-black">✓</span> Mọi tính năng của gói Tải Video Gốc</li>
        <li class="flex items-start gap-3 font-medium text-[#d9cfc5]"><span class="text-[#a2d5c6] font-black">✓</span> Tự động dịch sang Tiếng Việt</li>
        <li class="flex items-start gap-3 font-medium text-[#d9cfc5]"><span class="text-[#a2d5c6] font-black">✓</span> Lồng tiếng Việt cực tự nhiên</li>
        <li class="flex items-start gap-3 font-medium text-[#d9cfc5]"><span class="text-[#a2d5c6] font-black">✓</span> Tự động gắn phụ đề</li>
      </ul>
      <a class="text-center w-full bg-[#f6a287] text-[#2d2218] px-6 py-4 rounded-xl font-bold border-2 border-[#2d2218] hover:bg-[#e09177] transition-colors shadow-[4px_4px_0px_#2d2218]" href="/login?mode=signup">Đăng Ký &amp; Nhận 10k</a>
    </div>
  </div>
</section>
```

## Conversion notes
- Note price line structure: `0đ ` then span `/ video` (there is a space after 0đ / 3.000đ before the span).
- Checkmarks `✓` are text spans, differently colored per card (`#f6a287` on white card, `#a2d5c6` on dark card).
- `&amp;` → `&` in JSX text ("Đăng Ký & Nhận 10k").

## States & Behaviors
- "Dùng Ngay": `hover:bg-[#e5dcd3]`. "Đăng Ký & Nhận 10k": `hover:bg-[#e09177]`. Both `transition-colors`.
- Featured card is raised `md:-translate-y-4`, salmon offset shadow `8px_8px_0px_#f6a287`, rotated badge (`rotate-3`) hangs over top edge (`-top-4 right-8`).

## Responsive
- Grid 1 col → `md:grid-cols-2`; raise (`-translate-y-4`) only at md+.
