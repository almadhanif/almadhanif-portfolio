// QA: scroll tiap bagian ke viewport (memicu gambar lazy) lalu screenshot. Pakai: node scripts/qa-scroll.mjs <outDir> <selector> [theme] [width]
import { chromium } from 'playwright';
const [out, sel, theme = 'light', w = '1440'] = process.argv.slice(2);
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const ctx = await browser.newContext({ viewport: { width: +w, height: 900 }, colorScheme: theme, reducedMotion: 'reduce' });
const page = await ctx.newPage();
await page.goto('http://localhost:3030/', { waitUntil: 'networkidle' });
const total = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < total; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
await page.locator(sel).first().scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await page.screenshot({ path: out });
await browser.close();
