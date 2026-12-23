// Renders the phone-notification banner and status-bar badge into the site root.
// Usage (from the repo root): node scripts/notif/render.js   (needs Playwright)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const root = path.resolve(__dirname, '..', '..');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1024, height: 512 } });
  await p.goto('file://' + path.join(__dirname, 'banner.html'));
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(root, 'notif-banner.jpg'), type: 'jpeg', quality: 86 });
  // badge: white shape on transparent (Android tints it and shows it in the status bar)
  const q = await b.newPage({ viewport: { width: 96, height: 96 } });
  await q.setContent('<html><body style="margin:0;background:transparent"><svg width="96" height="96" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">'
    + '<defs><mask id="m"><rect width="96" height="96" fill="#fff"/>'
    + '<text x="48" y="61" text-anchor="middle" font-family="Liberation Sans,DejaVu Sans,sans-serif" font-weight="700" font-size="32" fill="#000">B</text></mask></defs>'
    + '<path mask="url(#m)" fill="#fff" d="M48 8c-3.3 0-6 2.7-6 6v2.6C30.6 19.3 22 29.6 22 42v18l-8 10v4h68v-4l-8-10V42c0-12.4-8.6-22.7-20-25.4V14c0-3.3-2.7-6-6-6z"/>'
    + '<path fill="#fff" d="M38 80a10 10 0 0 0 20 0z"/>'
    + '</svg></body></html>');
  await q.screenshot({ path: path.join(root, 'notif-badge.png'), omitBackground: true });
  await b.close();
})();
