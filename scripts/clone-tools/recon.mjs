// Recon script — runs INSIDE the Playwright container.
// Captures screenshots + global extraction for https://www.escbase.xyz/
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const URL = process.env.TARGET_URL || 'https://www.escbase.xyz/';
const REF = 'docs/design-references/escbase.xyz';
const RES = 'docs/research/escbase.xyz';
mkdirSync(REF, { recursive: true });
mkdirSync(RES, { recursive: true });

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const browser = await chromium.launch({
  headless: false, // via xvfb-run — headful evades bot detection better
  args: ['--disable-blink-features=AutomationControlled', '--no-sandbox'],
});
const ctx = await browser.newContext({
  userAgent: UA,
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
  locale: 'en-US',
});
// light stealth
await ctx.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
});
const page = await ctx.newPage();

console.log('Navigating to', URL);
const resp = await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
console.log('HTTP status:', resp && resp.status());

// Wait for possible Cloudflare challenge to clear + content to settle
await page.waitForTimeout(6000);
try { await page.waitForLoadState('networkidle', { timeout: 20000 }); } catch {}

const title = await page.title();
console.log('Title:', title);

// Scroll through the full page to trigger lazy-loaded assets/animations
await page.evaluate(async () => {
  await new Promise((res) => {
    let y = 0;
    const step = () => {
      window.scrollBy(0, window.innerHeight * 0.8);
      y += window.innerHeight * 0.8;
      if (y < document.body.scrollHeight + window.innerHeight) setTimeout(step, 250);
      else res();
    };
    step();
  });
});
await page.waitForTimeout(1500);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);

// Full-page desktop screenshot
await page.screenshot({ path: `${REF}/desktop-full.png`, fullPage: true });
console.log('Saved desktop-full.png');

// Save full rendered HTML
const html = await page.content();
writeFileSync(`${RES}/rendered.html`, html);

// Global extraction
const globals = await page.evaluate(() => {
  const uniq = (a) => [...new Set(a)];
  const els = [...document.querySelectorAll('*')];
  const fonts = uniq(els.slice(0, 4000).map((el) => getComputedStyle(el).fontFamily)).filter(Boolean);
  const colors = {};
  els.slice(0, 4000).forEach((el) => {
    const cs = getComputedStyle(el);
    [cs.color, cs.backgroundColor, cs.borderTopColor].forEach((c) => {
      if (c && c !== 'rgba(0, 0, 0, 0)') colors[c] = (colors[c] || 0) + 1;
    });
  });
  const topColors = Object.entries(colors).sort((a, b) => b[1] - a[1]).slice(0, 40);
  return {
    url: location.href,
    title: document.title,
    lang: document.documentElement.lang,
    metas: [...document.querySelectorAll('meta')].map((m) => ({
      name: m.getAttribute('name'), property: m.getAttribute('property'), content: m.getAttribute('content'),
    })).filter((m) => m.name || m.property),
    favicons: [...document.querySelectorAll('link[rel*="icon"],link[rel*="apple-touch"],link[rel="manifest"]')].map((l) => ({ rel: l.rel, href: l.href, sizes: l.sizes?.toString() })),
    stylesheets: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href),
    fontLinks: [...document.querySelectorAll('link')].map((l) => l.href).filter((h) => /font|typekit|googleapis/i.test(h)),
    fonts,
    topColors,
    images: [...document.querySelectorAll('img')].map((img) => ({
      src: img.src || img.currentSrc, alt: img.alt,
      w: img.naturalWidth, h: img.naturalHeight,
      cls: img.className?.toString().slice(0, 80),
      parentCls: img.parentElement?.className?.toString().slice(0, 80),
      pos: getComputedStyle(img).position, z: getComputedStyle(img).zIndex,
    })),
    videos: [...document.querySelectorAll('video')].map((v) => ({
      src: v.src || v.querySelector('source')?.src, poster: v.poster,
      autoplay: v.autoplay, loop: v.loop, muted: v.muted,
    })),
    bgImages: uniq([...document.querySelectorAll('*')].map((el) => getComputedStyle(el).backgroundImage).filter((b) => b && b !== 'none' && b.includes('url'))),
    svgCount: document.querySelectorAll('svg').length,
    scriptSrcs: [...document.querySelectorAll('script[src]')].map((s) => s.src).slice(0, 60),
    hasLenis: !!document.querySelector('.lenis') || !!window.Lenis,
    bodyText: document.body.innerText.slice(0, 6000),
  };
});
writeFileSync(`${RES}/globals.json`, JSON.stringify(globals, null, 2));
console.log('Images found:', globals.images.length, '| videos:', globals.videos.length, '| svg:', globals.svgCount);
console.log('Fonts:', globals.fonts.slice(0, 10).join(' | '));

// Section topology outline: direct children of main/body
const topology = await page.evaluate(() => {
  const root = document.querySelector('main') || document.body;
  return [...root.children].map((el, i) => {
    const r = el.getBoundingClientRect();
    return {
      i, tag: el.tagName.toLowerCase(),
      cls: el.className?.toString().slice(0, 120),
      id: el.id,
      h: Math.round(r.height),
      text: el.innerText?.slice(0, 160).replace(/\n+/g, ' | '),
      imgs: el.querySelectorAll('img').length,
      svgs: el.querySelectorAll('svg').length,
    };
  });
});
writeFileSync(`${RES}/topology.json`, JSON.stringify(topology, null, 2));

// Mobile screenshot
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(1200);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.screenshot({ path: `${REF}/mobile-full.png`, fullPage: true });
console.log('Saved mobile-full.png');

await browser.close();
console.log('RECON_DONE');
