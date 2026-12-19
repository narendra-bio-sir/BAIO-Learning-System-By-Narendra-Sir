/* Build the "Home Screen Icons" for every Home tool (More tools, Free Tools, Free Notes pill).
   For each tool it writes:
     pin/<key>.html          a small page: add this tool to the phone's Home screen; when opened from that icon it goes straight to the tool
     pin/<key>.webmanifest   its own web app manifest (name, icon, start_url) so the icon gets the tool's name and picture
     pin/icons/<key>-512.png, pin/icons/<key>-192.png   the icon: the tool's emoji on the BAIO purple, with "BAIO" under it
     pin/tools.js            the list used by home-screen.html
   <key> is the chip's id, else its link without .html (the same key the share banner uses for share/samples/).
   Run from the repo root:  node scripts/build-home-shortcuts.js   (needs Playwright + Chromium for the icons)
   Run it again whenever a Home tool is added or renamed. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'pin');

/* short names shown under the icon on the Home screen (phones cut long names at about 12 letters) */
const SHORT = {
  bhFreeNotes: 'Free Notes', bhGmChip: 'Guru Mantra', bhStoreChip: 'BAIO Store', bhUpiChip: 'Pay by UPI',
  bhSolChip: 'Solutions', bhBookChip: 'Exam Scorer', bhMmChip: 'Mind Maps', bhHwChip: 'Hand Notes',
  bhNtChip: 'NEET Tricks', bhPyqaBook: 'II PUC PYQ', bhPyqaBook1: 'I PUC PYQ', podcasts: 'Podcasts',
  timetable: 'Time Table', analytics: 'My Marks', pyq: 'Solve PYQs', 'pyq-analysis': 'PYQ Topics',
  'board-pyq-analysis': 'Board PYQs', bhQpChip: 'Board Papers', 'dpue-cet-mcq': 'DPUE MCQs', 'exam-corner': 'Exam Plan',
  careers: 'Careers', 'games-microscope': 'Microscope', 'diagram-mcq': 'Diagram MCQ', bhGalChip: 'Gallery',
  bhThemeChip: 'BAIO Theme', bhProgChip: 'My Progress', bhBadgeChip: 'Badges', bhPlanChip: 'NEET Plan',
  bhCdChip: 'Countdown', bhFactChip: 'Bio Fact', bhQuoteChip: "Sir's Quote", bhTipsChip: 'Study Tips',
  bhFreeNotesChip: 'Free Notes', bhWsChip: 'Worksheets', bhRfChip: 'Rapid Fire', bhPaChip: 'Activities',
  bhLecChip: 'Lecturers', bhGzChip: 'Game Zone', bhStoryChip: 'Storybooks', bhInChip: 'Illustrated',
  bhArtChip: 'Weightage', assistant: 'AI Assistant', bhLibChip: 'NCERT Books', bhQbChip: 'Q Bank',
  'ncert-library-bio-exam-papers': 'Model Papers', bhBpChip: 'Blue Prints', 'important-cards': 'Imp Topics',
  reels: 'Reels', tricks: 'Short Notes', offline: 'Offline', 'home-screen': 'Icons', 'reels-updates': 'Updates',
  'install-guide': 'Install', guide: 'Guide', 'download-notes-guide': 'Notes Help', 'ncert-library-kcet': 'KCET Papers',
  'app-walkthrough': 'Walkthrough', 'practical-plasmolysis': 'Practicals', 'call-whatsapp-help': 'Help',
  about: 'About', bhFcChip: 'Flash Cards', pcm: 'PCME'
};
/* tools shown first on home-screen.html */
const TOP = ['pyq', 'bhFreeNotes', 'bhRfChip', 'bhCdChip', 'bhFcChip', 'bhPlanChip', 'tricks', 'important-cards',
  'exam-corner', 'bhProgChip', 'diagram-mcq', 'dpue-cet-mcq'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(t){
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<!-- made by scripts/build-home-shortcuts.js: edit that, not this file -->
<script>/* opened from the Home screen icon: go straight to the tool */(function(){var q=/[?&]launch=1(&|$)/.test(location.search),sa=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true,nv=null;try{nv=performance.getEntriesByType('navigation')[0];}catch(e){}if(q&&!(nv&&nv.type==='reload')&&(sa||!document.referrer))location.replace(${JSON.stringify(t.target)});})();</script>
<title>${esc(t.short)} · BAIO</title>
<meta name="description" content="Add ${esc(t.name)} to your phone's Home screen. BAIO Learning System by Narendra Sir.">
<link rel="manifest" href="${t.key}.webmanifest">
<link rel="icon" href="icons/${t.key}-192.png">
<link rel="apple-touch-icon" href="icons/${t.key}-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${esc(t.short)}">
<meta name="theme-color" content="#2D1A6E">
<link rel="stylesheet" href="pin.css?v=1">
<script>(function(){var t='light';try{t=localStorage.getItem('baio_theme')||'light';}catch(e){}document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');})();</script>
</head>
<body data-target="${esc(t.target)}" data-name="${esc(t.name)}" data-short="${esc(t.short)}">
<main class="pin">
  <a class="back" href="../home-screen.html">‹ All Home screen icons</a>
  <img class="icon" src="icons/${t.key}-512.png" width="132" height="132" alt="">
  <p class="eyebrow">BAIO · Home screen icon</p>
  <h1>${esc(t.name)}</h1>
  <p class="lead">Put <b>${esc(t.short)}</b> on your phone's Home screen. One tap opens it straight away, like an app.</p>
  <div id="how"></div>
  <a class="open" href="${esc(t.target)}">Open ${esc(t.short)} now ›</a>
  <p class="foot">BAIO Learning System · Narendra Sir</p>
</main>
<script src="pin.js?v=1"></script>
</body>
</html>
`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.route(/^https?:/, r => r.abort());
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  const chips = await p.evaluate(() => [...document.querySelectorAll('.bh-chip, .bh-dlpill')].map(el => {
    const href = el.getAttribute('href') || '';
    const key = el.id || href.replace(/\.html/, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const s = el.querySelector('.tx b') || el.querySelector('span:not(.ic):not(.ar):not(.fr)');
    const i = el.querySelector('i, .ic');
    const ok = href && href.charAt(0) !== '#' && !/^(javascript|upi|tel|mailto):/i.test(href);
    return { key, name: (s ? s.textContent : el.textContent).replace(/\s+/g, ' ').trim(),
      icon: el.getAttribute('data-ic') || (i ? i.textContent.trim() : '🔗'),
      target: '../' + (ok ? href : 'index.html#go=' + encodeURIComponent(el.id)) };
  }));
  fs.mkdirSync(path.join(OUT, 'icons'), { recursive: true });
  const seen = {}, tools = [];
  const ip = await b.newPage();
  for (const c of chips) {
    if (seen[c.key]) continue; seen[c.key] = 1;
    if (!SHORT[c.key]) { console.error('No short name for', c.key, '- add it to SHORT'); process.exitCode = 1; continue; }
    const t = { ...c, name: c.name.replace(/\s+(from\s+)?₹\d+$/, ''), short: SHORT[c.key] };
    for (const size of [512, 192]) {
      await ip.setViewportSize({ width: size, height: size });
      await ip.setContent(`<html><body style="margin:0"><div style="width:${size}px;height:${size}px;position:relative;
        background:radial-gradient(circle at 78% 14%,rgba(255,196,64,.35),transparent 46%),radial-gradient(circle at 10% 92%,rgba(45,212,191,.28),transparent 50%),linear-gradient(145deg,#1A0F3D,#2D1A6E 55%,#4A2BA8);
        font-family:'Noto Color Emoji',sans-serif">
        <div style="position:absolute;left:0;right:0;top:${size * .2}px;text-align:center;font-size:${size * .36}px;line-height:1">${t.icon}</div>
        <div style="position:absolute;left:0;right:0;top:${size * .66}px;text-align:center;font:800 ${size * .1}px Poppins,Inter,'DejaVu Sans',sans-serif;letter-spacing:${size * .012}px;color:#F5C451">BAIO</div>
      </div></body></html>`);
      await ip.screenshot({ path: path.join(OUT, 'icons', `${t.key}-${size}.png`) });
    }
    const man = {
      id: `./${t.key}`, name: `${t.short} · BAIO`, short_name: t.short,
      description: `${t.name}: BAIO Learning System by Narendra Sir`,
      start_url: `./${t.key}.html?launch=1`, scope: '../', display: 'standalone', orientation: 'portrait',
      background_color: '#1A0F3D', theme_color: '#2D1A6E',
      icons: [
        { src: `icons/${t.key}-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: `icons/${t.key}-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: `icons/${t.key}-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    };
    fs.writeFileSync(path.join(OUT, `${t.key}.webmanifest`), JSON.stringify(man, null, 2) + '\n');
    fs.writeFileSync(path.join(OUT, `${t.key}.html`), page(t));
    tools.push({ k: t.key, n: t.name, s: t.short, top: TOP.includes(t.key) ? TOP.indexOf(t.key) + 1 : 0 });
  }
  fs.writeFileSync(path.join(OUT, 'tools.js'), '/* made by scripts/build-home-shortcuts.js: every Home tool that has a Home screen icon in pin/ */\nwindow.BAIO_PIN = ' +
    JSON.stringify(tools).replace(/\},\{/g, '},\n  {') + ';\n');
  /* shrink the icons: a 256-colour palette keeps them small (about 10 to 40 KB) with no visible change */
  const r = require('child_process').spawnSync('python3', ['-c', `
import glob
from PIL import Image
for f in glob.glob(${JSON.stringify(path.join(OUT, 'icons'))} + '/*.png'):
    im = Image.open(f).convert('RGB').quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
    im.save(f, 'PNG', optimize=True)
`], { stdio: 'inherit' });
  if (r.status) { console.error('Could not shrink the icons (needs python3 with Pillow)'); process.exitCode = 1; }
  console.log('Home screen icons:', tools.length);
  await b.close();
})();
