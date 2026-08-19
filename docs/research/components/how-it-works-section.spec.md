# HowItWorksSection Specification

## Overview
- **Target file:** `src/components/HowItWorksSection.tsx` (named export `HowItWorksSection`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` ("3 Bước Đơn Giản")
- **Interaction model:** static.

## Verbatim HTML
```html
<section id="how" class="px-6 py-20 bg-[#fdf8ef] border-t-2 border-b-2 border-[#2d2218] my-10">
  <div class="max-w-5xl mx-auto">
    <h2 class="text-3xl sm:text-5xl font-extrabold text-center mb-16 tracking-tight text-[#2d2218]">3 Bước Đơn Giản</h2>
    <div class="grid md:grid-cols-3 gap-8 relative">
      <div class="hidden md:block absolute top-12 left-1/6 right-1/6 h-1 border-t-4 border-dashed border-[#d4bca4] z-0" style="width: 66%; left: 16.66%;"></div>
      <div class="relative z-10 flex flex-col items-center text-center">
        <div class="w-24 h-24 rounded-full bg-white border-[4px] border-[#2d2218] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#2d2218] mb-6 z-10">1</div>
        <h3 class="text-xl font-bold mb-3 text-[#2d2218]">Dán Link</h3>
        <p class="text-[#6b5a4b] font-medium">Copy link video từ Douyin, TikTok, Xiaohongshu và dán vào hệ thống.</p>
      </div>
      <div class="relative z-10 flex flex-col items-center text-center mt-10 md:mt-0">
        <div class="w-24 h-24 rounded-full bg-[#f6a287] border-[4px] border-[#2d2218] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#2d2218] mb-6 z-10">2</div>
        <h3 class="text-xl font-bold mb-3 text-[#2d2218]">AI Xử Lý</h3>
        <p class="text-[#6b5a4b] font-medium">Hệ thống tải video gốc, tách âm, dịch và lồng tiếng Việt hoàn toàn tự động.</p>
      </div>
      <div class="relative z-10 flex flex-col items-center text-center mt-10 md:mt-0">
        <div class="w-24 h-24 rounded-full bg-[#a2d5c6] border-[4px] border-[#2d2218] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#2d2218] mb-6 z-10">3</div>
        <h3 class="text-xl font-bold mb-3 text-[#2d2218]">Nhận Kết Quả</h3>
        <p class="text-[#6b5a4b] font-medium">Tải video đã hoàn thiện với chất lượng cao nhất, sẵn sàng đăng tải lên các nền tảng.</p>
      </div>
    </div>
  </div>
</section>
```

## Conversion notes
- The dashed connector line has inline style overriding its classes. Net effect = `width: 66%; left: 16.66%`. **Convert to utilities, no inline style:** `hidden md:block absolute top-12 h-1 border-t-4 border-dashed border-[#d4bca4] z-0 w-[66%] left-[16.66%]` (drop `left-1/6 right-1/6`, superseded by the override).
- Circle backgrounds differ per step: white / `#f6a287` / `#a2d5c6`.

## States & Behaviors
- N/A.

## Responsive
- Grid 1 col (steps 2–3 get `mt-10`) → `md:grid-cols-3` (`md:mt-0`); connector line `hidden md:block`.
