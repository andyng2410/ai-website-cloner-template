# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx` (named export `Navbar`, server component)
- **Screenshot:** `docs/design-references/taivideonhanh.com/desktop-full.png` (top)
- **Interaction model:** static (NOT sticky — scrolls away with page). Hover states only.

## Verbatim HTML (source of truth — classes are exact Tailwind v4 utilities)
```html
<div class="p-4 sm:p-6">
  <nav class="flex items-center justify-between max-w-7xl mx-auto bg-white/80 backdrop-blur-md rounded-full px-6 py-4 border-2 border-[#2d2218] shadow-[4px_4px_0px_#2d2218]">
    <div class="flex items-center gap-2">
      <span class="text-2xl font-black tracking-tighter">🎥</span>
      <span class="font-bold text-xl tracking-tight text-[#2d2218]">TaiVideoNhanh</span>
    </div>
    <div class="hidden md:flex gap-8 font-semibold text-[#6b5a4b]">
      <a href="#features" class="hover:text-[#2d2218] transition-colors">Tính Năng</a>
      <a href="#pricing" class="hover:text-[#2d2218] transition-colors">Bảng Giá</a>
      <a class="text-[#e65c4f] font-bold hover:text-[#2d2218] transition-colors" href="/affiliate">🤝 Tiếp Thị (20%)</a>
      <a href="#how" class="hover:text-[#2d2218] transition-colors">Cách Hoạt Động</a>
      <a class="hover:text-[#2d2218] transition-colors" href="/blog">Blog</a>
    </div>
    <div class="flex items-center gap-4">
      <a class="hidden sm:block font-bold text-[#2d2218] hover:opacity-70 transition-opacity" href="/login">Đăng nhập</a>
      <a class="bg-[#f6a287] text-[#2d2218] px-5 py-2 rounded-full font-bold border-2 border-[#2d2218] shadow-[2px_2px_0px_#2d2218] hover:translate-y-[2px] hover:shadow-[0px_0px_0px_#2d2218] transition-all" href="/login?mode=signup">Đăng Ký Nhận 10k</a>
    </div>
  </nav>
</div>
```

## Conversion notes
- Keep every class EXACTLY. `class` → `className`. Plain `<a>` (routes /affiliate, /blog, /login are out of scope; keep hrefs verbatim).
- Component root is the `div.p-4.sm:p-6` wrapper (it sits OUTSIDE the max-w-7xl content column in page.tsx).
- Emoji are text content, not icons.

## States & Behaviors
- Links: `hover:text-[#2d2218]`, transition-colors. "Đăng nhập": hover:opacity-70.
- Signup pill: hover presses down 2px and shadow collapses 2px→0 (`transition-all`).
- No scroll behavior — nav is in normal flow.

## Responsive
- Center links: `hidden md:flex`. "Đăng nhập": `hidden sm:block`. No hamburger on mobile — logo + pill only.
