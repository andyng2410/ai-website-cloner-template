# FinalCtaSection Specification

## Overview
- **Target file:** `src/components/FinalCtaSection.tsx` (named export `FinalCtaSection`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` (salmon band before footer)
- **Interaction model:** static + CTA hover.

## Verbatim HTML
```html
<section class="px-6 py-20 bg-[#f6a287] text-center">
  <h2 class="text-3xl md:text-4xl font-extrabold text-[#2d2218] mb-4">Sẵn Sàng Xây Kênh Tiện Lợi &amp; Hiệu Quả?</h2>
  <p class="text-[#4a3b2c] font-medium mb-10 max-w-xl mx-auto">Đăng ký ngay hôm nay để nhận 10.000đ trải nghiệm miễn phí lồng tiếng AI.</p>
  <a class="inline-block bg-[#2d2218] text-white px-10 py-5 rounded-full font-bold text-lg border-2 border-[#2d2218] shadow-[4px_4px_0px_#6b5a4b] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#6b5a4b] transition-all" href="/login?mode=signup">Bắt Đầu Ngay - Miễn Phí</a>
</section>
```

## Conversion notes
- `&amp;` → `&`. Shadow color here is brown `#6b5a4b` (not the usual near-black).

## States & Behaviors
- CTA: press-down hover (translate-y 2px, shadow 4px→2px brown), `transition-all`.

## Responsive
- h2 `text-3xl → md:text-4xl` only.
