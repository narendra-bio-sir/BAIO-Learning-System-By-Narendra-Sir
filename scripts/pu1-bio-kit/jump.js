/* "Jump to Chapter" list on the chapter pages: adds the kit chapters (PU-I Ch14-17) after Chapter 13, and marks the
   current chapter.  apply(html, 'pu1-ch14') for a page the kit builds; apply(html) on any other page adds the links only. */
const NEW = { 14: ['🫁', 'Breathing and Exchange of Gases'], 15: ['❤️', 'Body Fluids and Circulation'], 16: ['💧', 'Excretory Products and their Elimination'], 17: ['🦴', 'Locomotion and Movement'] };
const link = (href, ic, n, t) => `      <a class="notif-modal-item chapter-jump-item" href="${href}">
        <span class="chapter-jump-icon">${ic}</span>
        <span><b>Chapter ${n}</b><span class="chapter-jump-title">${t}</span></span>
      </a>
`;
const cur = (ic, n, t) => `      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">${ic}</span>
        <span><b>Chapter ${n}</b><span class="chapter-jump-title">${t}</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>
`;
/* the PU-I item for chapter n (link or current), with its start/end offsets */
function find(s, n){
  const g = s.indexOf('<div class="chapter-jump-group">PUC-1'), g2 = s.indexOf('<div class="chapter-jump-group">PUC-2', g);
  if (g < 0 || g2 < 0) return null;
  const re = /      <(a|div) class="notif-modal-item chapter-jump-item[^"]*"[^>]*>[\s\S]*?<\/\1>\n/g; re.lastIndex = g; let m;
  while ((m = re.exec(s)) && m.index < g2) if (m[0].includes('<b>Chapter ' + n + '</b>')) return { i: m.index, j: m.index + m[0].length, cur: m[1] === 'div', txt: m[0] };
  return null;
}
function apply(s, curId){
  if (!s.includes('<div class="chapter-jump-group">PUC-1')) return s;
  const curN = curId ? +curId.replace(/\D/g, '').slice(1) : 0;
  /* make the old current item a link again */
  if (curId){ const g = s.indexOf('<div class="chapter-jump-group">PUC-1'), g2 = s.indexOf('<div class="chapter-jump-group">PUC-2', g);
    const seg = s.slice(g, g2).replace(/      <div class="notif-modal-item chapter-jump-item chapter-jump-current">\n        <span class="chapter-jump-icon">([^<]*)<\/span>\n        <span><b>Chapter (\d+)<\/b><span class="chapter-jump-title">([^<]*)<\/span><\/span>\n        <span class="chapter-jump-current-tag">You're here<\/span>\n      <\/div>\n/,
      (m, ic, n, t) => link(+n <= 3 ? 'ch' + n + '/' : 'pu1-ch' + n + '.html', ic, n, t));
    s = s.slice(0, g) + seg + s.slice(g2); }
  for (const n of [14, 15, 16, 17]){
    const [ic, t] = NEW[n]; const want = n === curN ? cur(ic, n, t) : link('pu1-ch' + n + '.html', ic, n, t);
    const have = find(s, n);
    if (have){ s = s.slice(0, have.i) + want + s.slice(have.j); continue; }
    let prev = null; for (let p = n - 1; p >= 1 && !prev; p--) prev = find(s, p);
    if (!prev) throw new Error('jump list: no earlier PU-I chapter to insert Chapter ' + n + ' after');
    s = s.slice(0, prev.j) + want + s.slice(prev.j);
  }
  return s;
}
module.exports = { apply, NEW };
