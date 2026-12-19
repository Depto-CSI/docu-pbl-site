/* Ilustraciones SVG para las presentaciones de transacciones (S6.3, S8.3).
   Estilo plano y relleno con la paleta Icesi; pasos con fragmentos de Reveal.js (un paso = flecha derecha).
   - F(html, i, cls, style): aparece en el paso i. cls admite las animaciones de deck.css: fly, pop, grow, stamp, shake.
   - stages([[html, desde, cls], ...]): estados sucesivos en el mismo lugar; desde null = visible al entrar.
   - vis(title, inner, opts): diapositiva con título compacto y escenario SVG de 1216x560. */
(function () {
  const P = { blue: '#5454E9', purple: '#865CF0', green: '#4CB979', yellow: '#E4EB60', orange: '#E9683B',
    gray1: '#88898C', gray2: '#CECFD4', ink: '#1e1b4b', text: '#334155', muted: '#64748b', navy: '#25236b',
    okDark: '#15803d', errDark: '#c2410c', sun: '#F5B83D', paper: '#ffffff', mist: '#f4f4fb' };
  const tint = { blue: '#e8e8fd', purple: '#efe8fe', green: '#e3f5ea', yellow: '#f8fad8', orange: '#fdebe4', gray: '#f1f2f4' };

  const idx = (i) => (i === undefined || i === null ? '' : ` data-fragment-index="${i}"`);
  const F = (html, i, cls = '', style = '') => `<g class="fragment ${cls}"${idx(i)}${style ? ` style="${style}"` : ''}>${html}</g>`;
  const FD = (html, i, cls = '', style = '') => `<div class="fragment ${cls}"${idx(i)} style="${style}">${html}</div>`;
  // llega volando desde (dx, dy) relativo a su posición final
  const fly = (html, i, dx, dy) => F(html, i, 'fly', `--fx:${dx}px;--fy:${dy}px`);
  const stages = (items) => items.map(([h, from, cls], k) => {
    const next = items[k + 1];
    const s = next ? F(h, next[1], 'fade-out') : h;
    return from === null || from === undefined ? s : F(s, from, cls || '');
  }).join('');
  const none = ['', null];

  // ── primitivas ──
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.size || 18}" font-weight="${o.w || 700}" fill="${o.c || P.ink}"${o.italic ? ' font-style="italic"' : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${s}</text>`;
  const R = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 14}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 2}"` : ''}${o.dash ? ' stroke-dasharray="9 7"' : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
  const Ci = (x, y, r, fill, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 2}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
  const at = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;

  // etiqueta redondeada: sólida (texto blanco) o con borde (solid: false)
  function chip(x, y, text, color = P.blue, o = {}) {
    const size = o.size || 18, w = o.w || Math.max(90, text.length * size * 0.56 + 34), h = o.h || 42;
    const solid = o.solid !== false;
    return R(x - w / 2, y - h / 2, w, h, solid ? color : (o.bg || '#fff'), { r: h / 2, stroke: solid ? null : color, sw: 2.5 })
      + T(x, y + size * 0.36, text, { size, c: solid ? (o.tc || '#fff') : color, w: 800 });
  }

  // flecha gruesa con punta propia
  function arrow(x1, y1, x2, y2, o = {}) {
    const c = o.c || P.blue, k = o.k || 0, wd = o.wd || 5;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const cx = mx - dy / len * k, cy = my + dx / len * k;
    const ax = x2 - cx, ay = y2 - cy, al = Math.hypot(ax, ay) || 1, ux = ax / al, uy = ay / al, hs = wd * 3.2;
    const bx = x2 - ux * hs, by = y2 - uy * hs;
    const head = `<path d="M${x2},${y2} L${bx - uy * hs * 0.6},${by + ux * hs * 0.6} L${bx + uy * hs * 0.6},${by - ux * hs * 0.6} Z" fill="${c}"/>`;
    let s = `<path d="M${x1},${y1} Q${cx},${cy} ${bx},${by}" fill="none" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="10 9"' : ''}/>` + head;
    if (o.label) s += T(o.lx ?? cx, (o.ly ?? cy) - 12, o.label, { size: o.size || 17, c, w: 800 });
    return s;
  }

  // ── ilustraciones (centradas en x, y) ──
  const person = (x, y, c = P.blue, s = 1) => at(x, y, s, Ci(0, -30, 19, c) + `<path d="M-32,40 C-32,2 32,2 32,40 Z" fill="${c}"/>`);
  const db = (x, y, c = P.blue, s = 1, label) => at(x, y, s,
    `<path d="M-50,-40 V40 A50,16 0 0 0 50,40 V-40 Z" fill="${c}"/>`
    + `<ellipse cx="0" cy="-40" rx="50" ry="16" fill="#fff" opacity=".35"/><ellipse cx="0" cy="-40" rx="50" ry="16" fill="none" stroke="${c}" stroke-width="3"/>`
    + `<path d="M-50,-8 A50,16 0 0 0 50,-8 M-50,20 A50,16 0 0 0 50,20" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>`)
    + (label ? T(x, y + 82 * s, label, { size: 18 }) : '');
  const server = (x, y, c = P.purple, s = 1, label) => at(x, y, s,
    [-46, -14, 18].map((yy) => R(-44, yy, 88, 28, c, { r: 7 }) + Ci(30, yy + 14, 4.5, P.yellow) + R(-34, yy + 11, 36, 6, '#fff', { r: 3, op: .5 })).join(''))
    + (label ? T(x, y + 76 * s, label, { size: 18 }) : '');
  const bus = (x, y, c = P.blue, s = 1) => at(x, y, s,
    R(-90, -42, 180, 74, c, { r: 16 }) + R(-78, -32, 128, 28, '#fff', { r: 6, op: .9 })
    + [-38, 2].map((v) => `<path d="M${v},-32 V-4" stroke="${c}" stroke-width="4"/>`).join('')
    + R(58, -32, 24, 44, '#fff', { r: 5, op: .9 }) + R(-90, 8, 180, 8, '#000', { r: 0, op: .12 })
    + Ci(-52, 34, 15, '#1f2937') + Ci(-52, 34, 6, '#9ca3af') + Ci(52, 34, 15, '#1f2937') + Ci(52, 34, 6, '#9ca3af')
    + R(84, 14, 8, 10, P.yellow, { r: 2 }));
  const payCard = (x, y, c = P.purple, s = 1) => at(x, y, s,
    R(-62, -40, 124, 80, c, { r: 12 }) + R(-62, -22, 124, 14, '#000', { r: 0, op: .18 })
    + R(-48, 2, 26, 20, P.yellow, { r: 4 }) + R(-14, 8, 60, 7, '#fff', { r: 3, op: .6 }));
  const validator = (x, y, s = 1) => at(x, y, s,
    R(-34, -52, 68, 104, P.navy, { r: 12 }) + R(-24, -40, 48, 34, P.green, { r: 6 })
    + [10, 18, 26].map((r) => `<path d="M${-r * .7},${30 - r * .7} A${r},${r} 0 0 1 ${r * .7},${30 - r * .7}" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`).join(''));
  const coin = (x, y, s = 1) => at(x, y, s, Ci(0, 0, 22, P.sun) + Ci(0, 0, 16, 'none', { stroke: '#fff', sw: 2.5, op: .7 }) + T(0, 7, '$', { size: 20, c: '#7c4a03', w: 900 }));
  const envelope = (x, y, c = P.purple, s = 1, text) => at(x, y, s,
    R(-34, -23, 68, 46, c, { r: 6 }) + `<path d="M-34,-21 L0,4 L34,-21" fill="none" stroke="#fff" stroke-width="3"/>`
    + (text ? T(0, 17, text, { size: 13, c: '#fff', w: 800 }) : ''));
  const flag = (x, y, c = P.green, s = 1) => at(x, y, s, R(-3, -44, 6, 88, '#334155', { r: 3 }) + `<path d="M3,-44 L46,-30 L3,-16 Z" fill="${c}"/>`);
  const lock = (x, y, c = P.orange, s = 1) => at(x, y, s, `<path d="M-14,-6 V-18 A14,14 0 0 1 14,-18 V-6" fill="none" stroke="${c}" stroke-width="6"/>` + R(-22, -8, 44, 34, c, { r: 7 }) + Ci(0, 8, 5, '#fff'));
  const bolt = (x, y, s = 1) => at(x, y, s, `<path d="M10,-46 L-24,6 H-2 L-12,46 L24,-8 H2 Z" fill="${P.sun}" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>`);
  const cross = (x, y, s = 1, c = P.orange) => at(x, y, s, Ci(0, 0, 22, c) + `<path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
  const check = (x, y, s = 1, c = P.green) => at(x, y, s, Ci(0, 0, 22, c) + `<path d="M-10,1 L-3,9 L11,-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  const logSheet = (x, y, lines, c = P.navy, s = 1) => at(x, y, s,
    R(-90, -100, 180, 200, '#fff', { r: 10, stroke: c, sw: 3 }) + R(-90, -100, 180, 34, c, { r: 10 }) + R(-90, -76, 180, 10, c, { r: 0 })
    + T(0, -77, 'WAL', { size: 17, c: '#fff', w: 900, ls: 2 })
    + lines.map((l, k) => T(-74, -36 + k * 26, l, { a: 'start', size: 14, c: P.text, w: 700 })).join(''));
  const gear = (x, y, c = P.purple, s = 1) => at(x, y, s,
    [0, 45, 90, 135].map((a) => `<rect x="-7" y="-34" width="14" height="68" rx="3" fill="${c}" transform="rotate(${a})"/>`).join('') + Ci(0, 0, 25, c) + Ci(0, 0, 10, '#fff'));
  const monitor = (x, y, c = P.blue, s = 1, inner = '') => at(x, y, s,
    R(-110, -70, 220, 140, c, { r: 14 }) + R(-98, -58, 196, 116, '#fff', { r: 8 }) + R(-14, 70, 28, 22, c, { r: 0 }) + R(-50, 90, 100, 10, c, { r: 5 }) + inner);
  const tunnel = (x, y, w, h) => `<path d="M${x},${y + h} V${y + h * .45} A${w / 2},${h * .45} 0 0 1 ${x + w},${y + h * .45} V${y + h} Z" fill="#475569"/><path d="M${x + 22},${y + h} V${y + h * .5} A${w / 2 - 22},${h * .4} 0 0 1 ${x + w - 22},${y + h * .5} V${y + h} Z" fill="#1f2937"/>`;
  const noSignal = (x, y, s = 1) => at(x, y, s, [10, 20, 30].map((r) => `<path d="M${-r},${-r * .2} A${r},${r} 0 0 1 ${r},${-r * .2}" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`).join('')
    + `<path d="M-30,-34 L30,10" stroke="${P.orange}" stroke-width="5" stroke-linecap="round"/>`);
  // número grande con rótulo pequeño encima
  const big = (x, y, value, label, c = P.ink, o = {}) => (label ? T(x, y - (o.size || 64) * 0.95, label, { size: 16, c: P.muted, w: 800, ls: 1.5 }) : '')
    + T(x, y, value, { size: o.size || 64, c, w: 900, a: o.a });
  // panel con encabezado de color
  const panel = (x, y, w, h, title, c = P.blue, o = {}) => R(x, y, w, h, o.bg || '#fff', { r: 18, stroke: o.stroke || P.gray2, sw: 2 })
    + R(x, y, w, 48, c, { r: 18 }) + R(x, y + 30, w, 18, c, { r: 0 }) + T(x + w / 2, y + 32, title, { size: 19, c: '#fff', w: 800 });

  const scene = (inner, h = 560, w = 1216) => `<svg class="stage-svg" width="${w}px" height="${h}px" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Plus Jakarta Sans, sans-serif">${inner}</svg>`;

  // diapositiva visual: título compacto arriba, logo pequeño a la derecha, escenario debajo
  function vis(title, inner, o = {}) {
    return icesi.slideStandard(title, '')
      .replace('class="slide standard"', `class="slide standard vis"${o.bg ? ` style="background:${o.bg}"` : ''}`)
      .replace('<div class="slide-content"></div>', `${o.kicker ? `<div class="vis-kicker">${o.kicker}</div>` : ''}<div class="vis-stage">${o.html ? inner : scene(inner, o.h)}</div>`);
  }
  // frase grande sobre color, para preguntas y transiciones
  const statement = (text, bg = P.blue, sub = '') => `<section data-background-color="${bg}"><div class="statement"><div>${text}</div>${sub ? `<small>${sub}</small>` : ''}</div></section>`;

  // código con pasos de resaltado y notas que cambian con cada paso
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const codeSteps = (code, steps, lang = 'java') => `<pre><code class="language-${lang}" data-trim data-line-numbers="${steps}" data-fragment-index="0">${esc(code.trim())}</code></pre>`;
  const NOTE_COLORS = [P.blue, P.purple, P.green, P.orange];
  function notes(list) {
    const n = list.length;
    return `<div style="position:relative;min-height:380px">${list.map(([title, html], k) => {
      const cls = k === 0 ? 'fragment fade-out' : (k < n - 1 ? 'fragment current-visible' : 'fragment');
      return `<div class="${cls}" data-fragment-index="${k === 0 ? 0 : k - 1}" style="position:absolute;inset:0 0 auto 0">
        <div class="note-card" style="--c:${NOTE_COLORS[k % 4]}"><div class="note-n">${k + 1}</div><div><div class="note-t">${title}</div><div class="note-b">${html}</div></div></div></div>`;
    }).join('')}</div>`;
  }
  const two = (title, a, b) => vis(title, `<div class="two"><div class="col">${a}</div><div class="col">${b}</div></div>`, { html: true });

  // mosaico de tarjetas de color (HTML); cada una aparece en su paso
  const tiles = (items, cols = 3) => `<div class="tiles" style="grid-template-columns:repeat(${cols},1fr)">${items.map(([title, body, c, iconSvg], i) =>
    FD(`<div class="tile" style="--c:${c}">${iconSvg ? `<div class="tile-i">${iconSvg}</div>` : ''}<div class="tile-t">${title}</div><div class="tile-b">${body}</div></div>`, i, 'pop')).join('')}</div>`;
  const svgIcon = (inner, w = 90, h = 70) => `<svg width="${w}px" height="${h}px" viewBox="${-w / 2} ${-h / 2} ${w} ${h}">${inner}</svg>`;

  window.esc6 = { P, tint, F, FD, fly, stages, none, T, R, Ci, at, chip, arrow, person, db, server, bus, payCard, validator, coin, envelope,
    flag, lock, bolt, cross, check, logSheet, gear, monitor, tunnel, noSignal, big, panel, scene, vis, statement, codeSteps, notes, two, tiles, svgIcon };
})();
