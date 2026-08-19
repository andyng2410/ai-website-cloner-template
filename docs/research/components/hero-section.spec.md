# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx` (named export `HeroSection`, **client component** — `'use client'`)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` (hero), `submit-result.png` (error state)
- **Interaction model:** click-driven form submit with async loading + error states (mocked, no backend).

## Verbatim HTML (default state)
```html
<main class="relative px-4 sm:px-6 pt-16 pb-24 text-center flex flex-col items-center overflow-hidden">
  <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-extrabold text-[#2d2218] max-w-4xl leading-[1.1] mb-6 tracking-tight z-10 px-2">Nền Tảng Tải &amp; Lồng Tiếng Xây Kênh <br class="hidden sm:block">Nhanh – Tiện – Rẻ!</h1>
  <p class="text-base sm:text-lg md:text-xl text-[#6b5a4b] max-w-2xl font-medium mb-10 z-10 px-4">Tải video chất lượng cao không logo miễn phí. Trí tuệ nhân tạo tự động dịch và lồng tiếng Việt chuẩn xác, cực nhanh, cực rẻ giúp bạn sáng tạo nội dung và xây kênh mỗi ngày.</p>
  <form class="w-full max-w-2xl relative z-10">
    <div class="flex flex-col sm:flex-row gap-4 bg-white p-2 rounded-[2rem] sm:rounded-full border-4 border-dashed border-[#2d2218]">
      <div class="flex-1 flex items-center px-4 py-2">
        <span class="text-2xl mr-3 opacity-50">🔗</span>
        <input required placeholder="Dán link video Douyin, TikTok, Xiaohongshu..." class="w-full bg-transparent border-none outline-none font-medium text-lg text-[#2d2218] placeholder:text-[#a08f7f]" type="text" value="">
      </div>
      <button type="submit" class="bg-[#d4bca4] text-[#2d2218] px-8 py-4 sm:py-0 rounded-full font-bold text-lg border-2 border-[#2d2218] hover:bg-[#c2aa91] transition-colors disabled:opacity-50">Phân Tích</button>
    </div>
    <p class="mt-4 text-sm font-semibold text-[#8b7a6b]">Hỗ trợ tải từ: Douyin, TikTok, Xiaohongshu, Kuaishou, Bilibili.</p>
  </form>
</main>
```

## Verbatim HTML (error card — appears as sibling AFTER `</form>`, inside `<main>`)
```html
<div class="mt-8 w-full max-w-2xl p-6 rounded-2xl border-2 border-[#2d2218] shadow-[4px_4px_0px_#2d2218] text-left bg-[#ffcdc2]">
  <h3 class="font-bold text-xl text-[#2d2218] mb-2">❌ Lỗi</h3>
  <p class="text-[#6b5a4b] font-medium mb-4">Không thể tải video từ link này. Nền tảng có thể đã chặn hoặc link không hợp lệ.</p>
</div>
```

## States & Behaviors (observed live)
- **Trigger:** form submit (input has `required`, so browser validation blocks empty submit).
- **State A (idle):** button text `Phân Tích`, enabled.
- **State B (loading):** button `disabled` + text `Đang xử lý...` (`disabled:opacity-50` dims it). Real site holds ~10–20s.
- **State C (error):** error card rendered below form; button reverts to `Phân Tích`, enabled. Card persists.
- **Clone mock:** `onSubmit` → `preventDefault()`, clear error, set loading; `setTimeout` ~2000ms → stop loading, show error card. Controlled input with `useState`.

## Conversion notes
- `'use client'` + `useState` for `url`, `loading`, `error`. No other libraries.
- Keep h1 text with `<br className="hidden sm:block" />` before "Nhanh – Tiện – Rẻ!". The dash is an en-dash: `Nhanh – Tiện – Rẻ!`.
- `&amp;` in h1 → `&` plain text in JSX.

## Responsive
- h1 scales `text-4xl → sm:5xl → md:6xl → lg:[4.2rem]`; br hidden below sm.
- Form container: column + `rounded-[2rem]` below sm; row + `rounded-full` at sm+. Button `py-4 sm:py-0`.
