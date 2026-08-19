# taivideonhanh.com — Behavior Bible

Findings from the Playwright interaction sweep (desktop 1440px, mobile 390px), verified against the live site on 2026-08-19.

## Global

- **No smooth scroll library** — no Lenis/Locomotive; `scroll-behavior: auto` on html and body. Anchor links (`#features`, `#pricing`, `#how`) jump **instantly**.
- **No scroll-driven animations** — DOM innerHTML identical before/after scrolling; no IntersectionObserver reveal effects on the landing page.
- **Nav is NOT sticky/fixed** — `position: static` on nav and its wrapper; it scrolls away with the page (verified: rect.top = -576 at scrollY 600).
- **No dark mode** — single light theme.
- Selection color: `selection:bg-[#ffcdc2]` on the root wrapper div.
- Zero `<img>`, `<video>`, inline `<svg>` — all iconography is emoji glyphs. Favicon is `/favicon.svg`.
- Fonts: pure system stack `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif` + emoji fallbacks. No webfonts loaded.
- CSS framework: Tailwind v4 (arbitrary-value utilities inline on every element). The rendered DOM classes ARE the design spec.

## Hero form ("Phân Tích")

- **Interaction model: click-driven (form submit), async loading state.**
- Input `required`; submit with a video URL →
  - Button becomes **disabled** and its label changes `Phân Tích` → `Đang xử lý...` (class `disabled:opacity-50` dims it).
  - Real API call takes ~10–20s, then (for a blocked/invalid link) an **error card** appears below the form and the button reverts to `Phân Tích` (enabled).
- Error card (exact HTML captured live):
  ```html
  <div class="mt-8 w-full max-w-2xl p-6 rounded-2xl border-2 border-[#2d2218] shadow-[4px_4px_0px_#2d2218] text-left bg-[#ffcdc2]">
    <h3 class="font-bold text-xl text-[#2d2218] mb-2">❌ Lỗi</h3>
    <p class="text-[#6b5a4b] font-medium mb-4">Không thể tải video từ link này. Nền tảng có thể đã chặn hoặc link không hợp lệ.</p>
  </div>
  ```
- **Clone mock:** on submit, show loading state for ~2s, then render the error card (no real backend in scope).

## FAQ accordion

- **Interaction model: native `<details>/<summary>`** — no JS.
- The `+` glyph rotates 45° when open via `group-open:rotate-45 transition-transform` (group class on `<details>`).
- Multiple items can be open simultaneously (independent `<details>`, no exclusive behavior).

## Hover states (all pure CSS, declared in Tailwind classes)

- Nav links: `hover:text-[#2d2218] transition-colors` (from `#6b5a4b`).
- "Đăng nhập": `hover:opacity-70 transition-opacity`.
- "Đăng Ký Nhận 10k" (nav): `hover:translate-y-[2px] hover:shadow-[0px_0px_0px_#2d2218] transition-all` — button presses down, offset shadow collapses.
- "Phân Tích": `hover:bg-[#c2aa91] transition-colors`.
- Pricing "Dùng Ngay": `hover:bg-[#e5dcd3]`; "Đăng Ký & Nhận 10k": `hover:bg-[#e09177]`.
- Affiliate CTA: `hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2d2218]` (from 4px shadow).
- Final CTA: `hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#6b5a4b]` (from 4px, brown shadow).
- Footer links: `hover:text-white transition-colors`.

## Responsive behavior (Tailwind breakpoints: sm 640, md 768, lg 1024)

- **Nav**: center link group hidden below `md`; "Đăng nhập" hidden below `sm`. **No hamburger menu** — mobile shows only logo + signup pill.
- **Hero h1**: `text-4xl → sm:text-5xl → md:text-6xl → lg:text-[4.2rem]`; `<br>` before "Nhanh – Tiện – Rẻ!" hidden below `sm`.
- **Hero form**: `flex-col` below `sm` (container `rounded-[2rem]`), row + `rounded-full` at `sm+`. Button `py-4 sm:py-0`.
- **Features grid**: 1 col → `sm:grid-cols-2` → `lg:grid-cols-3`. Section `rounded-t-[3rem] sm:rounded-[3rem]`.
- **Steps**: stacked with `mt-10` between (except first) → `md:grid-cols-3`, dashed connector line `hidden md:block`.
- **Pricing**: 1 col → `md:grid-cols-2`; featured card `md:-translate-y-4` only at md+.
- **Affiliate steps**: 1 col → `sm:grid-cols-3`.
- **Footer**: 1 col → `md:grid-cols-3`.
