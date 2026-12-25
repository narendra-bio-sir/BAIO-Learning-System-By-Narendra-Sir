/* BAIO "build it" reel: What is a nucleosome made of? (II PUC Biology Ch 5, Molecular Basis of Inheritance), about 40 s.
   Filmed with build-stage.html. Facts from NCERT XII Ch 5 (DNA packaging): DNA about 2.2 m long in a nucleus of about
   10^-6 m; histones are positively charged (rich in lysine and arginine); eight histones form a histone octamer; the
   negatively charged DNA wraps around it to form a nucleosome, which holds about 200 bp of DNA; nucleosomes look like
   beads-on-string under the electron microscope; chromatin fibres coil further into metaphase chromosomes, and this
   higher packaging needs non-histone chromosomal (NHC) proteins. H1 (the linker histone) is shown in NCERT Fig 5.4.
   say = voice line (Devanagari Hindi with English terms, ElevenLabs), cap = caption (Roman Hinglish, *word* = purple).
   World units: the stage is 1080 x 1190; cam {x, y, s} = world centre and zoom. */
(function(){
const X0 = 540, Y0 = 600, GAPX = 620, R = 50, RX = 210, RY = 46, H = 70;      // nucleosome spacing, histone radius, DNA coil
const COL = [['#FF8FB6', '#F0508A', '#B92D63'], ['#FFC170', '#F59322', '#B8650A'], ['#B6A3FF', '#7F5CFF', '#4F2FC4'], ['#6FE0C6', '#1FB894', '#0D7A61'], ['#8D7BB8', '#4A3A78', '#241A45']];
const NAMES = ['H2A', 'H2B', 'H3', 'H4'];
/* the 8 histones of an octamer: [dx, dy, kind], back row first */
const OCT = [[-138, -44, 0], [-46, -44, 1], [46, -44, 2], [138, -44, 3], [-138, 44, 3], [-46, 44, 2], [46, 44, 1], [138, 44, 0]];
const defs = COL.map((c, i) => `<radialGradient id="g${i}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')
  + `<radialGradient id="glow"><stop offset="0" stop-color="#FFD23F" stop-opacity=".55"/><stop offset="1" stop-color="#FFD23F" stop-opacity="0"/></radialGradient>`;

/* ---- DNA geometry ---- */
const bez = (a, b, c, d, n) => { const o = []; for (let k = 0; k <= n; k++) { const u = k / n, v = 1 - u;
  o.push({ x: v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], y: v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1], f: 1 }); } return o; };
const line = (a, b, n) => { const o = []; for (let k = 0; k <= n; k++) { const u = k / n; o.push({ x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, f: 1 }); } return o; };
const cx = k => X0 + GAPX * k;
function coil(k){ const o = []; for (let th = Math.PI; th <= 4 * Math.PI + 1e-6; th += .035) o.push({ x: cx(k) + RX * Math.cos(th), y: Y0 - H + 2 * H * (th - Math.PI) / (3 * Math.PI) + RY * Math.sin(th), f: Math.sin(th) > 0 ? 1 : 0 }); return o; }
const startOf = k => [cx(k) - RX, Y0 - H], endOf = k => [cx(k) + RX, Y0 + H];
function link(k){ const a = endOf(k), d = startOf(k + 1); return bez(a, [a[0] + 95, a[1] + 55], [d[0] - 95, d[1] - 55], d, 40); }
const LINK = {}, COIL = {}; for (let k = -2; k <= 2; k++) { COIL[k] = coil(k); if (k < 2) LINK[k] = link(k); }
const LEAD_IN = line([-1400, Y0 + H], endOf(-1), 30), LEAD_OUT = line(startOf(2), [3000, Y0 - H], 30);
const H1 = k => LINK[k][7];                                                  // the linker histone sits where the DNA leaves the nucleosome
const join = (...a) => a.reduce((o, p) => o.concat(o.length ? p.slice(1) : p), []);

/* draw a DNA path (array of points) revealed up to fraction rv; returns [back, front] SVG */
function dna(pts, rv, op){ if (rv <= 0) return ['', ''];
  const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y));
  const lim = L[L.length - 1] * Math.min(1, rv), W = 13, LAM = 56, out = ['', ''];
  let run = null; const runs = [];
  for (let k = 0; k < pts.length && L[k] <= lim; k++) { const p = pts[k], q = pts[Math.min(pts.length - 1, k + 1)], r0 = pts[Math.max(0, k - 1)];
    let tx = q.x - r0.x, ty = q.y - r0.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
    const w = W * Math.sin(2 * Math.PI * L[k] / LAM), A = [p.x - ty * w, p.y + tx * w], B = [p.x + ty * w, p.y - tx * w];
    if (!run || run.f !== p.f) { if (run) run.a.push(A), run.b.push(B); run = { f: p.f, a: [], b: [], r: [] }; runs.push(run); }
    run.a.push(A); run.b.push(B); if (k % 3 === 0) run.r.push([A, B]); }
  runs.forEach(r => { const pa = 'M' + r.a.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), pb = 'M' + r.b.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    const o = r.f ? 1 : .5;
    out[r.f] += `<g opacity="${o * (op == null ? 1 : op)}">` + r.r.map(([a, b]) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#CFC5F2" stroke-width="3"/>`).join('')
      + `<path d="${pa}" fill="none" stroke="#3D5AFE" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${pb}" fill="none" stroke="#E8337F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`; });
  return out; }

const ball = (x, y, r, kind, o, txt) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#g${kind})" stroke="rgba(30,15,80,.25)" stroke-width="2"/>`
  + (txt ? `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${r * .46}" fill="#fff" opacity="${txt}">${NAMES[kind] || ''}</text>` : '') + '</g>';
function octamer(k, u, txt){ if (u <= 0) return ''; const s = .3 + .7 * u; let h = '';
  OCT.forEach(([dx, dy, kind]) => { h += ball(cx(k) + dx * s, Y0 + dy * s, R * (u < 1 ? .6 + .4 * u : 1), kind, Math.min(1, u * 2), txt); }); return h; }

/* ---- screen-space scenes ---- */
/* beat 0: a very long DNA thread that gets packed into a tiny nucleus */
const SPAG = (() => { const o = []; const rows = [130, 300, 470, 640, 810, 980];
  rows.forEach((y, r) => { const dir = r % 2 ? -1 : 1; for (let k = 0; k <= 60; k++) { const u = k / 60, x = dir > 0 ? 60 + 960 * u : 1020 - 960 * u;
    o.push({ x, y: y + 38 * Math.sin(u * Math.PI * 5 + r), f: 1 }); }
    if (r < rows.length - 1) { const xe = dir > 0 ? 1020 : 60; for (let k = 1; k < 10; k++) o.push({ x: xe + dir * 40 * Math.sin(k / 10 * Math.PI), y: y + (rows[r + 1] - y) * k / 10, f: 1 }); } });
  return o; })();
/* beat 7: chromatin fibre (a coil of nucleosome beads) and a metaphase chromosome */
function fibre(u){ let back = '', front = '', thread = []; const n = 34;
  for (let k = 0; k < n; k++) { const ph = k / n * 7 * Math.PI, x = 250 + 92 * Math.cos(ph), y = 230 + 760 * k / n, d = Math.sin(ph);
    thread.push([x, y]); const a = cl((u * (n + 6) - k) / 6); if (a <= 0) continue;
    const kind = k % 4, s = `<circle cx="${x}" cy="${y}" r="${(20 + 6 * d) * (.4 + .6 * a)}" fill="url(#g${kind})" stroke="rgba(30,15,80,.25)" stroke-width="2" opacity="${a * (d > 0 ? 1 : .55)}"/>`;
    if (d > 0) front += s; else back += s; }
  const m = Math.max(2, Math.round(u * n)); const th = `<polyline points="${thread.slice(0, m).map(p => p.join(',')).join(' ')}" fill="none" stroke="#3D5AFE" stroke-width="5" opacity=".7"/>`;
  return back + th + front; }
function chromosome(u, cx0, cy0){ if (u <= 0) return ''; let h = '';
  [[-1, 0], [1, 1]].forEach(([sg]) => { [-1, 1].forEach(arm => {
    const ang = sg * 17 * arm, len = 300 * ease(u);
    h += `<g transform="translate(${cx0} ${cy0}) rotate(${ang})"><rect x="${-62 + sg * 0}" y="${arm < 0 ? -len : 0}" width="124" height="${len}" rx="62" fill="url(#g2)" stroke="rgba(30,15,80,.3)" stroke-width="3"/>`
      + Array.from({ length: 9 }, (_, i) => { const yy = (arm < 0 ? -1 : 1) * (40 + i * 30); return Math.abs(yy) < len - 30 ? `<path d="M-46 ${yy} q23 -12 46 0 t46 0" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5"/>` : ''; }).join('') + '</g>'; }); });
  h += `<ellipse cx="${cx0}" cy="${cy0}" rx="40" ry="26" fill="#FFD23F" stroke="#B8650A" stroke-width="3" opacity="${cl(u * 2 - 1)}"/>`;
  return h; }
const cl = u => Math.max(0, Math.min(1, u)), ease = u => u <= 0 ? 0 : u >= 1 ? 1 : u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const pop = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);

window.PROMO = {
  stage: 'build',
  out: 'baio-nucleosome-reel',
  tag: 'II PUC · CH 5',
  eb: 'Biology · Molecular Basis of Inheritance',
  title: 'What is a <em>nucleosome</em> made of?',
  preload: ['zone/narendra-sir.jpg'],
  cover: 21,
  defs,
  beats: [
    { tone: 'curious', say: 'एक cell का DNA, दो point दो metre लंबा! Nucleus में fit कैसे? चलो, build करते हैं!',
      cap: 'Ek cell ka *DNA* · *2.2 metre* lamba! · *Nucleus* mein fit kaise? · Chalo, *build* karte hain!',
      labels: [{ t: 'DNA ≈ 2.2 m', s: 'in one human cell', atS: [540, 470], toS: [540, 560], f: .12 },
               { t: 'Nucleus', s: '≈ 10⁻⁶ m across', atS: [640, 690], toS: [820, 900], f: .55 }] },
    { tone: 'confident', sec: 1, cam: { x: X0, y: Y0, s: 1.8 }, camDur: .01,
      say: 'पहले, histone. एक positively charged protein, lysine और arginine से भरा.',
      cap: 'Pehle, *histone* · ek *positively charged* protein · *lysine* aur *arginine* se bhara',
      labels: [{ t: 'Histone', s: '+ve charge · lysine, arginine', at: [X0 + 30, Y0 - 40], to: [X0 + 120, Y0 - 200], f: .2 }] },
    { tone: 'excited', cam: { x: X0, y: Y0, s: 1.45 },
      say: 'आठ histones मिलकर, histone octamer. H two A, H two B, H three, H four, दो-दो.',
      cap: '*Aath* histones milkar · *histone octamer* · *H2A, H2B, H3, H4* · *do-do*',
      labels: [{ t: 'Histone octamer', s: 'H2A · H2B · H3 · H4, two of each', at: [X0 + 46, Y0 - 90], to: [X0, Y0 - 270], f: .3 }] },
    { tone: 'confident', cam: { x: X0, y: Y0, s: 1.3 },
      say: 'अब negatively charged DNA, इसके चारों ओर लिपट जाता है.',
      cap: 'Ab *negatively charged DNA* · iske *chaaron or* · lipat jaata hai',
      labels: [{ t: 'DNA', s: '−ve charge · wraps around', at: [X0, Y0 + 46], to: [X0, Y0 + 260], f: .45 }] },
    { tone: 'excited', cam: { x: X0, y: Y0, s: 1.45 },
      say: 'यही है nucleosome! इसमें लगभग दो सौ base pairs DNA होता है.',
      cap: 'Yahi hai *nucleosome!* · ismein lagbhag · *200 base pairs* DNA',
      labels: [{ t: 'Nucleosome', s: 'octamer + ≈ 200 bp DNA', at: [X0 - 120, Y0 - 100], to: [X0, Y0 - 270], f: .05, big: 1 }] },
    { tone: 'confident', cam: { x: X0 + 310, y: Y0, s: .76 },
      say: 'बीच का DNA है linker DNA. और उस पर बैठता है, H one histone.',
      cap: 'Beech ka DNA · *linker DNA* · aur us par baithta hai · *H1 histone*',
      labels: [{ t: 'Linker DNA', at: [LINK[0][24].x, LINK[0][24].y], to: [X0 + 310, Y0 + 330], f: .3 },
               { t: 'H1 histone', s: 'linker histone', at: [H1(0).x, H1(0).y - 20], to: [X0 + 220, Y0 - 330], f: .62 }] },
    { tone: 'excited', cam: { x: X0 + 310, y: Y0, s: .42 },
      say: 'Electron microscope में यह दिखते हैं, beads on string जैसे!',
      cap: 'Electron microscope mein · yeh dikhte hain · *beads-on-string* jaise!',
      labels: [{ t: 'Beads-on-string', s: 'seen in the electron microscope', at: [X0 + 620, Y0 - 120], to: [X0 + 620, Y0 - 800], f: .5, big: 1 }] },
    { tone: 'confident', sec: 1,
      say: 'फिर और coiling से chromatin fibre, और metaphase में, chromosome!',
      cap: 'Phir aur *coiling* se · *chromatin fibre* · aur metaphase mein · *chromosome!*',
      labels: [{ t: 'Chromatin fibre', atS: [250, 230], toS: [250, 80], f: .12 },
               { t: 'Chromosome', s: 'metaphase', atS: [790, 330], toS: [790, 80], f: .45 },
               { t: 'NHC proteins', s: 'needed for higher packing', atS: [835, 700], toS: [760, 1050], f: .6 }] },
    { tone: 'warmly', cam: { x: X0, y: 300, s: 1 },
      say: 'तो nucleosome है, histone octamer प्लस दो सौ base pairs DNA. Save कर लो!',
      cap: 'Toh *nucleosome* = · *histone octamer* + *200 bp DNA* · *Save* kar lo!',
      sum: { f: .02, html: '<div class="k">Nucleosome =</div>'
        + '<div class="r" data-d=".4"><span style="color:#5B2EE0">Histone octamer</span> + <span style="color:#E8337F">≈ 200 bp DNA</span></div>'
        + '<div class="s" data-d=".9">H2A · H2B · H3 · H4, two of each &nbsp;·&nbsp; H1 on the linker DNA</div>'
        + '<div class="rw" data-d="1.4"><img class="ph" src="../../zone/narendra-sir.jpg" alt=""><div class="pl"><span class="a">🔖 Save for NEET &amp; KCET</span><span class="b">FREE notes in the BAIO app</span></div></div>' } },
    { tone: 'warmly',
      say: 'मैं हूँ Narendra Sir. मेरे सारे channels को follow करो, YouTube, Instagram, Telegram और WhatsApp पर. मिलते हैं अगली video में!',
      cap: 'Main hoon *Narendra Sir* · Mere saare channels · *follow* karo! · YouTube · Instagram · Telegram · aur WhatsApp · Milte hain agli video mein!',
      follow: { d: .1, photo: 'zone/narendra-sir.jpg', title: 'Narendra Sir', sub: 'Bio Guru · BAIO Learning System', cta: 'FOLLOW 👇',
        ch: [{ img: 'icons/youtube.svg', n: 'YouTube', h: '@biogurunarendrasir', d: 4.0 },
             { img: 'icons/instagram.svg', n: 'Instagram', h: '@new_gen_bioguru', d: 4.95 },
             { img: 'icons/telegram.svg', n: 'Telegram', h: 't.me/BAIO_Learning_System', d: 5.75 },
             { img: 'icons/whatsapp.svg', n: 'WhatsApp Channel', h: 'BioGuru Narendra Sir', d: 6.3 }] } }
  ],
  draw(T){
    const t = T.t, p = T.p, at = T.at; let back = '', mid = '', front = '', scr = '';
    /* world layer: hidden in beat 0 and while the chromosome scene (beat 7) plays */
    const wOp = t < at(1) ? 0 : t < at(7) ? 1 : t < at(8) ? 1 - p(7, { d: 0 }, .5) : p(8, { d: 0 }, .5);
    if (wOp > 0) {
      /* beat 1: one histone with + charges; beat 2: the other seven fly in */
      const asm = ease(p(2, { f: .05 }, 1.3)), txt = p(2, { f: .55 }, .5);
      if (T.i <= 2) {
        const lone = OCT[2]; mid += ball(X0 + lone[0] * asm, Y0 + lone[1] * asm, R, lone[2], 1, txt);
        OCT.forEach((o, j) => { if (j === 2) return; const u = ease(p(2, { f: .05 + j * .03 }, 1.1)); if (u <= 0) return;
          const ang = j * .9 + 1, fx = X0 + Math.cos(ang) * 700, fy = Y0 + Math.sin(ang) * 700;
          mid += ball(fx + (X0 + o[0] - fx) * u, fy + (Y0 + o[1] - fy) * u, R, o[2], cl(u * 3), txt); });
        const pc = 1 - p(2, { f: 0 }, .4); if (pc > 0) for (let j = 0; j < 6; j++) { const a = j / 6 * 2 * Math.PI + t * .8, s = pop(p(1, { f: .35 + j * .05 }, .35));
          mid += `<g opacity="${pc * s}"><circle cx="${X0 + Math.cos(a) * 82}" cy="${Y0 + Math.sin(a) * 82}" r="${15 * s}" fill="#fff" stroke="#7F5CFF" stroke-width="3"/><text x="${X0 + Math.cos(a) * 82}" y="${Y0 + Math.sin(a) * 82 + 8}" text-anchor="middle" font-family="Poppins" font-weight="900" font-size="24" fill="#5B2EE0">+</text></g>`; }
      } else mid += octamer(0, 1, txt);
      /* beat 3: DNA wraps nucleosome 0; beat 4: glow; beat 5: linker, H1, nucleosome 1; beat 6: the rest of the string */
      const r3 = p(3, { f: .02 }, BEATS[3].voice * .85), r5 = p(5, { f: .1 }, BEATS[5].voice * .55), u6 = p(6, { f: .05 }, 1.2);
      const lead = 1 - u6;
      let d = dna(join(LEAD_IN.slice(14), LINK[-1], COIL[0]), r3, 1); back += d[0]; front += d[1];
      if (lead < 1 && lead > 0) { d = dna(LEAD_IN.slice(0, 15), 1, lead); front += d[1]; }
      if (r5 > 0) { d = dna(join(LINK[0], COIL[1], LINK[1], LEAD_OUT.slice(0, 16)), r5, 1); back += d[0]; front += d[1]; }
      const g4 = p(4, { f: 0 }, .5) * (1 - p(5, { f: 0 }, .6));
      if (g4 > 0) back = `<ellipse cx="${X0}" cy="${Y0}" rx="${320}" ry="${230}" fill="url(#glow)" opacity="${g4}"/>` + back;
      mid += octamer(1, ease(p(5, { f: .32 }, .6)), txt);
      if (u6 > 0) { [-2, -1, 2].forEach((k, j) => { const u = ease(p(6, { f: .05 + j * .08 }, .7));
          mid += octamer(k, u, txt); d = dna(COIL[k], 1, u); back += d[0]; front += d[1]; });
        [-2, -1].forEach(k => { d = dna(LINK[k], 1, u6); front += d[1]; });
        d = dna(join(line([-3000, Y0 - H], startOf(-2), 30)), 1, u6); front += d[1];
        d = dna(LEAD_OUT, 1, u6); front += d[1]; }
      const hb = (k, u) => u > 0 ? ball(H1(k).x, H1(k).y, 30 * pop(u), 4, 1, 0) : '';
      front += hb(0, p(5, { f: .6 }, .4)); [-2, -1, 1].forEach((k, j) => { front += hb(k, p(6, { f: .2 + j * .06 }, .4)); });
    }
    /* beat 0 (screen): a long thread, then packed into a tiny nucleus */
    if (t < at(1) + .4) { const o = 1 - p(1, { d: 0 }, .4), sh = ease(p(0, { f: .5 }, 1.6)), k = 1 - .86 * sh;
      const nu = pop(p(0, { f: .45 }, .5));
      if (nu > 0) scr += `<circle cx="540" cy="600" r="${150 * nu}" fill="#EDE6FF" stroke="#7F5CFF" stroke-width="6" opacity="${o}"/>`
        + `<circle cx="540" cy="600" r="${44 * nu}" fill="#D9CCFF" opacity="${o * .8}"/>`;
      const d = dna(SPAG, p(0, { f: 0 }, BEATS[0].voice * .4), o);
      scr += `<g transform="translate(540 600) scale(${k}) translate(-540 -600)">${d[1]}</g>`; }
    /* beat 7 (screen): chromatin fibre → chromosome */
    const s7 = t < at(7) ? 0 : t < at(8) ? p(7, { d: 0 }, .5) : 1 - p(8, { d: 0 }, .5);
    if (s7 > 0) { const f = p(7, { f: 0 }, BEATS[7].voice * .4), c = p(7, { f: .38 }, 1.2), ar = p(7, { f: .32 }, .5);
      scr += `<g opacity="${s7}">${fibre(f)}`
        + `<g opacity="${ar}"><path d="M405 600 L${405 + 150 * ease(ar)} 600" stroke="#5B2EE0" stroke-width="12" stroke-linecap="round"/><path d="M${535 + 20 * (1 - ar)} 570 l35 30 l-35 30" fill="none" stroke="#5B2EE0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`
        + chromosome(ease(c), 790, 620) + '</g>'; }
    return { world: back + mid + front, screen: scr };
  }
};
})();
