# AffiliateSection Specification

## Overview
- **Target file:** `src/components/AffiliateSection.tsx` (named export `AffiliateSection`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` (mint green band)
- **Interaction model:** static + CTA hover.

## Verbatim HTML
```html
<section class="px-6 py-20 bg-[#a2d5c6] text-center border-t-4 border-b-4 border-[#2d2218]">
  <div class="max-w-4xl mx-auto">
    <span class="bg-[#e65c4f] text-white text-xs font-black px-4 py-1.5 rounded-full border-2 border-[#2d2218] uppercase tracking-wider mb-4 inline-block shadow-[2px_2px_0px_#2d2218]">🎁 TIẾP THỊ LIÊN KẾT 20% HOA HỒNG TRỌN ĐỜI</span>
    <h2 class="text-3xl md:text-5xl font-black text-[#2d2218] mb-6 leading-tight">Tạo Thu Nhập Thụ Động Cùng TaiVideoNhanh</h2>
    <p class="text-lg text-[#2d2218]/90 font-bold mb-8 max-w-2xl mx-auto leading-relaxed">Chia sẻ link giới thiệu cá nhân của bạn lên TikTok, Facebook, Youtube. Nhận ngay <b class="text-[#e65c4f] bg-white px-2 py-0.5 rounded-lg border border-[#2d2218]">20% hoa hồng trọn đời</b> mỗi khi người dùng nạp tiền tự động 24/7!</p>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left">
      <div class="bg-white border-3 border-[#2d2218] rounded-2xl p-5 shadow-[4px_4px_0px_#2d2218]">
        <span class="text-2xl block mb-2">🔗</span>
        <h4 class="font-black text-[#2d2218] mb-1">1. Lấy Link Cá Nhân</h4>
        <p class="text-xs font-medium text-[#6b5a4b]">Mỗi tài khoản có 1 đường link tiếp thị riêng chứa Mã Ref duy nhất.</p>
      </div>
      <div class="bg-white border-3 border-[#2d2218] rounded-2xl p-5 shadow-[4px_4px_0px_#2d2218]">
        <span class="text-2xl block mb-2">📢</span>
        <h4 class="font-black text-[#2d2218] mb-1">2. Chia Sẻ Video / Bài Viết</h4>
        <p class="text-xs font-medium text-[#6b5a4b]">Đăng bài hướng dẫn làm video hoặc review công cụ lên mạng xã hội.</p>
      </div>
      <div class="bg-white border-3 border-[#2d2218] rounded-2xl p-5 shadow-[4px_4px_0px_#2d2218]">
        <span class="text-2xl block mb-2">💸</span>
        <h4 class="font-black text-[#2d2218] mb-1">3. Nhận 20% Tự Động</h4>
        <p class="text-xs font-medium text-[#6b5a4b]">Hoa hồng được cộng thẳng vào ví tự động 3 giây sau khi khách nạp tiền.</p>
      </div>
    </div>
    <a class="inline-block bg-[#f6a287] text-[#2d2218] px-8 py-4 rounded-full font-black text-lg border-3 border-[#2d2218] shadow-[4px_4px_0px_#2d2218] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2d2218] transition-all" href="/affiliate">Tham Gia Tiếp Thị 20% Ngay ➔</a>
  </div>
</section>
```

## Conversion notes
- `border-3` is valid Tailwind v4 (numeric utility). Keep as-is.
- Inline `<b>` highlight inside the paragraph — keep the `<b>` tag with its classes.
- Arrow in CTA is the character `➔` (U+2794), not an icon.

## States & Behaviors
- CTA: press-down hover (translate-y 2px, shadow 4px→2px), `transition-all`.

## Responsive
- Step cards: 1 col → `sm:grid-cols-3`. h2 `text-3xl → md:text-5xl`.
