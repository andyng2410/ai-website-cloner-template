# FeaturesSection Specification

## Overview
- **Target file:** `src/components/FeaturesSection.tsx` (named export `FeaturesSection`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` (dark brown block)
- **Interaction model:** static. No hover states on cards.

## Verbatim HTML
```html
<section id="features" class="px-6 py-20 bg-[#2d2218] text-[#f3efe8] rounded-t-[3rem] sm:rounded-[3rem] mx-2 mb-10">
  <div class="max-w-5xl mx-auto">
    <h2 class="text-3xl sm:text-5xl font-extrabold text-center mb-16 tracking-tight">Tại sao chọn TaiVideoNhanh?</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <div class="bg-[#3e3125] p-8 rounded-3xl border-2 border-[#5c4a38]">
        <div class="text-4xl mb-4">🚀</div>
        <h3 class="text-xl font-bold mb-3 text-white">Tốc độ chớp nhoáng</h3>
        <p class="text-[#a89b8d] font-medium leading-relaxed">Tải video góc cực nhanh. Hệ thống lồng tiếng AI xử lý 1 video chỉ trong vòng 1-2 phút.</p>
      </div>
      <div class="bg-[#3e3125] p-8 rounded-3xl border-2 border-[#5c4a38]">
        <div class="text-4xl mb-4">🗣️</div>
        <h3 class="text-xl font-bold mb-3 text-white">Giọng đọc siêu thực</h3>
        <p class="text-[#a89b8d] font-medium leading-relaxed">Sử dụng công nghệ AI hàng đầu (Vbee, OpenAI) cho ra giọng đọc tự nhiên như người thật.</p>
      </div>
      <div class="bg-[#3e3125] p-8 rounded-3xl border-2 border-[#5c4a38]">
        <div class="text-4xl mb-4">💰</div>
        <h3 class="text-xl font-bold mb-3 text-white">Chi phí siêu rẻ</h3>
        <p class="text-[#a89b8d] font-medium leading-relaxed">Tải video miễn phí 100%. Lồng tiếng chỉ 3.000đ/video. Thanh toán linh hoạt qua VietQR.</p>
      </div>
    </div>
  </div>
</section>
```

## Conversion notes
- May map over a typed const array (`FeatureCard`-shape: emoji/title/description) or write 3 literal cards — output HTML must be identical.
- Text is verbatim — note "Tải video góc cực nhanh" ("góc" sic, keep as-is).

## States & Behaviors
- N/A (no hovers, no animation).

## Responsive
- Grid: 1 col → `sm:grid-cols-2` → `lg:grid-cols-3` (3rd card wraps to 2nd row at sm–lg).
- Section corners: `rounded-t-[3rem]` mobile, full `sm:rounded-[3rem]`.
