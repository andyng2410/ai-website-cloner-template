// Interaction sweep for taivideonhanh.com — runs inside clonebox container.
import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: false, args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'vi-VN' });
const page = await ctx.newPage();
await page.goto('https://taivideonhanh.com/', { waitUntil: 'networkidle', timeout: 60000 });

// 1. Global scroll behavior + nav stickiness
const globalInfo = await page.evaluate(() => {
  const nav = document.querySelector('nav');
  const navWrap = nav.parentElement;
  return {
    htmlScrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    bodyScrollBehavior: getComputedStyle(document.body).scrollBehavior,
    scrollPaddingTop: getComputedStyle(document.documentElement).scrollPaddingTop,
    navPosition: getComputedStyle(nav).position,
    navWrapPosition: getComputedStyle(navWrap).position,
    navRectTop: nav.getBoundingClientRect().top,
  };
});
console.log('GLOBAL:', JSON.stringify(globalInfo));

// 2. Scroll to 600 — does nav stay? do any classes mutate?
const beforeHTML = await page.evaluate(() => document.querySelector('#root').innerHTML.length);
await page.evaluate(() => window.scrollTo(0, 600));
await page.waitForTimeout(800);
const afterScroll = await page.evaluate(() => ({
  navRectTop: document.querySelector('nav').getBoundingClientRect().top,
  htmlLen: document.querySelector('#root').innerHTML.length,
}));
console.log('AFTER SCROLL 600:', JSON.stringify(afterScroll), 'beforeLen:', beforeHTML);

// 3. FAQ details toggle
await page.evaluate(() => window.scrollTo(0, 0));
const faq = page.locator('#faq details').first();
await faq.scrollIntoViewIfNeeded();
await faq.locator('summary').click();
await page.waitForTimeout(400);
const faqOpen = await page.evaluate(() => document.querySelector('#faq details').open);
console.log('FAQ first open after click:', faqOpen);

// 4. Anchor link click (#pricing) — smooth or instant?
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
await page.click('nav a[href="#pricing"]');
await page.waitForTimeout(150);
const midY = await page.evaluate(() => window.scrollY);
await page.waitForTimeout(1000);
const endY = await page.evaluate(() => window.scrollY);
console.log('ANCHOR #pricing: y@150ms =', midY, ' y@1150ms =', endY, midY < endY - 50 ? '(SMOOTH)' : '(INSTANT)');

// 5. Form submit with a fake tiktok URL — where does it go?
await page.evaluate(() => window.scrollTo(0, 0));
await page.fill('main form input', 'https://www.tiktok.com/@x/video/123456');
await Promise.all([
  page.waitForTimeout(2500),
  page.click('main form button[type="submit"]'),
]);
console.log('AFTER SUBMIT url:', page.url());
const bodySnippet = await page.evaluate(() => document.body.innerText.slice(0, 400).replace(/\n+/g, ' | '));
console.log('AFTER SUBMIT body:', bodySnippet);

await browser.close();
console.log('SWEEP_DONE');
