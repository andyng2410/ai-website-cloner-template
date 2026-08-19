# taivideonhanh.com — Page Topology

Single landing page, one scroll column, no fixed/sticky overlays, no z-index layering beyond local stacking inside sections.

```
<body>                                             (default white)
└── div.min-h-screen.bg-[#f3efe8].font-sans.selection:bg-[#ffcdc2]   ← page wrapper, cream bg
    ├── div.p-4.sm:p-6                              ① NAVBAR wrapper (flow, NOT sticky)
    │   └── nav  (pill: white/80 blur, border-2 #2d2218, shadow 4px offset)
    └── div.max-w-7xl.mx-auto                       ← content column (1280px max)
        ├── main  #hero                             ② HERO (h1 + sub + analyze form) [click-driven form]
        ├── section#features                        ③ FEATURES "Tại sao chọn" (dark brown rounded 3rem, 3 cards) [static]
        ├── section#how                             ④ HOW "3 Bước Đơn Giản" (#fdf8ef band, 3 circles + dashed connector) [static]
        ├── section#pricing                         ⑤ PRICING (2 cards, right one dark+raised+badge) [static]
        ├── section (affiliate)                     ⑥ AFFILIATE (mint #a2d5c6 band, badge + 3 white cards + CTA) [static]
        ├── section#faq                             ⑦ FAQ (7 native <details> accordions) [click-driven, native]
        ├── section (final CTA)                     ⑧ FINAL CTA (salmon #f6a287 band) [static]
        └── footer                                  ⑨ FOOTER (dark brown, 3 cols) [static]
```

## Order & spans

| # | Component | Section attrs | Interaction model |
|---|-----------|---------------|-------------------|
| ① | `Navbar` | inside `div.p-4.sm:p-6`, full-bleed (outside max-w-7xl column) | static + hovers |
| ② | `HeroSection` | `<main class="relative px-4 sm:px-6 pt-16 pb-24 text-center flex flex-col items-center overflow-hidden">` | click-driven form w/ async mock |
| ③ | `FeaturesSection` | `id="features"`, `mx-2 mb-10`, dark `#2d2218`, `rounded-t-[3rem] sm:rounded-[3rem]` | static |
| ④ | `HowItWorksSection` | `id="how"`, `bg-[#fdf8ef] border-t-2 border-b-2 border-[#2d2218] my-10` | static |
| ⑤ | `PricingSection` | `id="pricing"`, `max-w-5xl mx-auto` | static |
| ⑥ | `AffiliateSection` | `bg-[#a2d5c6] border-t-4 border-b-4 border-[#2d2218]` | static |
| ⑦ | `FaqSection` | `id="faq"`, `max-w-4xl mx-auto py-24` | native details toggle |
| ⑧ | `FinalCtaSection` | `bg-[#f6a287]` | static |
| ⑨ | `Footer` | `bg-[#2d2218] text-[#d9cfc5]` | static + hovers |

Note: ①/navbar sits OUTSIDE the `max-w-7xl` column (its own wrapper has the max-w-7xl on the nav itself); sections ②–⑨ all live INSIDE one `div.max-w-7xl.mx-auto`. Full-bleed-looking bands (④⑥⑧⑨) are still capped at 1280px — at viewports wider than 1280px the cream page bg shows on both sides.

## Assembly (page.tsx)

```tsx
<div className="min-h-screen bg-[#f3efe8] font-sans selection:bg-[#ffcdc2]">
  <Navbar />
  <div className="max-w-7xl mx-auto">
    <HeroSection />
    <FeaturesSection />
    <HowItWorksSection />
    <PricingSection />
    <AffiliateSection />
    <FaqSection />
    <FinalCtaSection />
    <Footer />
  </div>
</div>
```
