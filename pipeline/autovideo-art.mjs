// Keyword-driven canvas art for the generic video pipeline (B1/B2 vehicle).
// Style identity comes from a palette: costume + backdrop motif + prop colors.
import { makeCanvas, save, pen, oval, drawCharacter, mulberry32, INK } from "./artlib.mjs";

export { drawCharacter };

const W = 1280, H = 720;

// ---------- palettes ----------
export const PALETTES = {
  "B1":   { style: "B1", backdrop: null, ink: INK, accent: "#2e6b3a",
            costume: { type: "shirt", shirtColor: "#ffffff", limbColor: INK, headFill: "#ffffff", palm: INK } },
  "A1.1": { style: "B1", backdrop: null, ink: INK, accent: "#2e6b3a",
            costume: { type: "shirt", shirtColor: "#ffffff", limbColor: INK, headFill: "#ffffff", palm: INK } },
  "A1.2": { style: "B1", backdrop: null, ink: "#1a1a1a", accent: "#1a1a1a", mono: true,
            costume: { type: "shirt", shirtColor: "#1a1a1a", limbColor: "#1a1a1a", headFill: "#ffffff", palm: "#1a1a1a" } },
  "B2":   { style: "B2", backdrop: "warm", ink: "#2b2a26", accent: "#d7372c",
            costume: { type: "shirt", shirtColor: "#2a8f85", limbColor: INK, headFill: "#fff8ec", palm: "#f0c987" } },
  "A2.1": { style: "B2", backdrop: "tech", ink: "#232838", accent: "#3a6df0",
            costume: { type: "beanie", color: "#d7372c", shirtColor: "#f2b632", limbColor: INK, headFill: "#fff8ec", palm: "#f0c987" } },
  "A2.2": { style: "B2", backdrop: "dusk", ink: "#2b2330", accent: "#e8963c",
            costume: { type: "beanie", color: "#d7372c", shirtColor: "#f2b632", limbColor: INK, headFill: "#fff8ec", palm: "#f0c987" } },
  "A3":   { style: "B2", backdrop: "cave", ink: "#2e2418", accent: "#a3572b",
            costume: { type: "vest", color: "#7a5a34", limbColor: INK, headFill: "#fff2dc", palm: "#e8c79a" } },
  "A4":   { style: "B2", backdrop: "cozy", ink: "#3a2c22", accent: "#d97b29",
            costume: { type: "shirt", shirtColor: "#e8863c", limbColor: INK, headFill: "#fff8ec", palm: "#f0c987" } },
  "A5":   { style: "B2", backdrop: "history", ink: "#26262e", accent: "#2e5aa8",
            costume: { type: "robe", color: "#34549c", accent: "#b2352f", limbColor: INK, headFill: "#fff8ec", palm: "#f0c987" } },
  "A6":   { style: "B2", backdrop: "noir", ink: "#0f1420", accent: "#e8a13c",
            costume: { type: "hoodie", color: "#b35a1c", limbColor: "#1c2230", headFill: "#efe9df", palm: "#efe9df" } },
};

// ---------- backdrops (full-frame 1280x720, drawn plain: no motion) ----------
const BACKDROPS = {
  warm(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#f7efdc"); g.addColorStop(1, "#f2e4c4");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    oval(ctx, 1080, 120, 70, 70, { fill: "rgba(240,180,90,0.35)" });
    pen(ctx, [[80, 640], [300, 640], [520, 640]], { w: 3, color: "rgba(120,100,70,0.25)", jitter: 2, rnd: r });
  },
  tech(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#dde4f2"); g.addColorStop(1, "#c9d4ea");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(58,109,240,0.16)";
    for (let i = 0; i < 16; i++) ctx.fillRect(60 + r() * 1160, 60 + r() * 560, 10, 10);
    ctx.strokeStyle = "rgba(58,109,240,0.22)"; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(r() * W, r() * H); ctx.lineTo(r() * W, r() * H);
      ctx.lineTo(r() * W, r() * H); ctx.stroke();
    }
    ctx.fillStyle = "#b9c6de"; ctx.fillRect(0, 660, W, 60);
  },
  dusk(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#f5c98a"); g.addColorStop(0.55, "#d98a5c"); g.addColorStop(1, "#8a4a52");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    oval(ctx, 640, 430, 90, 90, { fill: "rgba(255,220,150,0.85)" });
    ctx.fillStyle = "#5c3a44"; ctx.fillRect(0, 560, W, 160);
    pen(ctx, [[-20, 560], [1300, 560]], { w: 4, color: "#4c3038", jitter: 1, rnd: r });
    pen(ctx, [[640, 620], [590, 700]], { w: 8, color: "rgba(245,220,180,0.5)", jitter: 1, rnd: r });
    pen(ctx, [[640, 620], [700, 700]], { w: 8, color: "rgba(245,220,180,0.5)", jitter: 1, rnd: r });
  },
  cave(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#4a3826"); g.addColorStop(1, "#2c2015");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) {
      const x = 40 + i * 145, len = 40 + r() * 90;
      pen(ctx, [[x, 0], [x + 12, len * 0.6], [x, len]], { w: 10, color: "#241a10", jitter: 2, rnd: r });
    }
    // torch glow on the wall
    const g2 = ctx.createRadialGradient(200, 300, 20, 200, 300, 260);
    g2.addColorStop(0, "rgba(220,140,60,0.25)"); g2.addColorStop(1, "rgba(220,140,60,0)");
    ctx.fillStyle = g2; ctx.fillRect(0, 60, 420, 480);
    ctx.fillStyle = "#3a2c1a"; ctx.fillRect(0, 640, W, 80);
  },
  cozy(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#f3e2c8"); g.addColorStop(1, "#e8d0ac");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // window with warm light
    ctx.fillStyle = "#c9a878"; ctx.fillRect(80, 90, 220, 260);
    ctx.fillStyle = "rgba(255,214,140,0.9)"; ctx.fillRect(96, 106, 188, 228);
    pen(ctx, [[186, 106], [186, 334]], { w: 6, color: "#c9a878", jitter: 0.8, rnd: r });
    pen(ctx, [[96, 220], [284, 220]], { w: 6, color: "#c9a878", jitter: 0.8, rnd: r });
    // potted plant right
    pen(ctx, [[1150, 640], [1150, 560]], { w: 7, color: "#6a4a2c", jitter: 1, rnd: r });
    oval(ctx, 1150, 540, 60, 44, { fill: "#5a8a4a", stroke: "#4a6a3a", w: 3, rnd: r });
    ctx.fillStyle = "#d8b98c"; ctx.fillRect(0, 650, W, 70);
  },
  history(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#efe3cc"); g.addColorStop(1, "#e0d0b0");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // distant castle silhouette
    ctx.fillStyle = "rgba(120,100,80,0.4)";
    ctx.fillRect(950, 320, 60, 180); ctx.fillRect(1030, 280, 80, 220); ctx.fillRect(1130, 340, 50, 160);
    for (const [x, w] of [[950, 60], [1030, 80], [1130, 50]]) {
      ctx.beginPath(); ctx.moveTo(x - 6, 320 + (w === 80 ? -40 : 0));
      ctx.lineTo(x + w / 2, 260 + (w === 80 ? -60 : 20)); ctx.lineTo(x + w + 6, 320 + (w === 80 ? -40 : 0));
      ctx.fill();
    }
    // ground path
    pen(ctx, [[-10, 640], [400, 620], [800, 660], [1300, 630]], { w: 26, color: "rgba(160,130,90,0.4)", jitter: 3, rnd: r });
  },
  noir(ctx, r) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#141a28"); g.addColorStop(1, "#1e2636");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // city silhouette
    ctx.fillStyle = "#0c1018";
    for (let x = 0; x < W; x += 90) ctx.fillRect(x, 300 + r() * 80, 70, H);
    // amber windows
    ctx.fillStyle = "rgba(232,161,60,0.7)";
    for (let i = 0; i < 22; i++) ctx.fillRect(10 + r() * 1240, 340 + r() * 240, 8, 10);
    // street lamp pool
    ctx.fillStyle = "rgba(232,161,60,0.14)";
    oval(ctx, 240, 640, 170, 46, { fill: "rgba(232,161,60,0.14)" });
    ctx.fillStyle = "#0a0e16"; ctx.fillRect(0, 660, W, 60);
  },
};

export function drawBackdrop(dir, file, palette, seed) {
  if (!palette.backdrop) return null;
  const ctx = makeCanvas(W, H);
  (BACKDROPS[palette.backdrop] || BACKDROPS.warm)(ctx, mulberry32(seed));
  save(ctx, dir, file);
  return `${dir}/${file}`;
}

// ---------- props (transparent bg, ~260x260 canvas) ----------
const PROPS = {
  money(ctx, r, a) {
    pen(ctx, [[40, 90], [220, 90], [220, 170], [40, 170]], { w: 5, color: a.ink, close: true, rnd: r });
    oval(ctx, 130, 130, 24, 24, { fill: a.accent, stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[70, 200], [190, 200]], { w: 4, color: a.ink, rnd: r });
    oval(ctx, 130, 226, 26, 26, { fill: a.accent, stroke: a.ink, w: 3.5, rnd: r });
  },
  phone(ctx, r, a) {
    pen(ctx, [[90, 30], [170, 30], [170, 210], [90, 210]], { w: 5, color: a.ink, close: true, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(100, 48, 60, 130);
    oval(ctx, 130, 196, 7, 7, { fill: a.ink });
  },
  idea(ctx, r, a) {
    oval(ctx, 130, 110, 52, 58, { fill: "#f5d76e", stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[112, 170], [112, 190], [148, 190], [148, 170]], { w: 4, color: a.ink, rnd: r });
    for (const [dx, dy] of [[-70, -50], [0, -80], [70, -50]]) pen(ctx, [[130, 40], [130 + dx, 40 + dy]], { w: 3, color: "#e8b93c", jitter: 1, rnd: r });
  },
  heart(ctx, r, a) {
    ctx.fillStyle = a.accent;
    ctx.beginPath(); ctx.moveTo(130, 200);
    ctx.bezierCurveTo(30, 130, 60, 40, 130, 90);
    ctx.bezierCurveTo(200, 40, 230, 130, 130, 200);
    ctx.fill(); pen(ctx, [[130, 90], [130, 200]], { w: 0.1, color: a.accent, jitter: 0, rnd: r });
    pen(ctx, [[60, 70], [40, 40]], { w: 4, color: a.ink, jitter: 1, rnd: r });
  },
  time(ctx, r, a) {
    oval(ctx, 130, 120, 70, 70, { fill: "#ffffff", stroke: a.ink, w: 5, rnd: r });
    pen(ctx, [[130, 120], [130, 70]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
    pen(ctx, [[130, 120], [168, 140]], { w: 5, color: a.accent, jitter: 0.6, rnd: r });
    pen(ctx, [[130, 48], [130, 38]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
  },
  chart(ctx, r, a) {
    ctx.fillStyle = a.accent; ctx.fillRect(60, 160, 40, 60); ctx.fillRect(110, 120, 40, 100); ctx.fillRect(160, 70, 40, 150);
    pen(ctx, [[50, 220], [210, 220]], { w: 5, color: a.ink, jitter: 1, rnd: r });
    pen(ctx, [[60, 140], [130, 100], [190, 50]], { w: 5, color: a.ink, jitter: 1, rnd: r });
    pen(ctx, [[190, 50], [172, 52], [190, 68]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
  },
  book(ctx, r, a) {
    pen(ctx, [[50, 80], [50, 190]], { w: 5, color: a.ink, jitter: 1, rnd: r });
    pen(ctx, [[50, 80], [120, 92], [126, 196]], { w: 4, color: a.ink, jitter: 1, rnd: r });
    pen(ctx, [[126, 196], [130, 92], [206, 80], [206, 190], [130, 196]], { w: 4, color: a.ink, jitter: 1, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(96, 96, 30, 8);
  },
  city(ctx, r, a) {
    ctx.fillStyle = a.accent;
    ctx.fillRect(30, 140, 50, 100); ctx.fillRect(90, 100, 60, 140); ctx.fillRect(160, 150, 60, 90);
    pen(ctx, [[120, 100], [120, 60]], { w: 4, color: a.ink, jitter: 0.6, rnd: r });
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    for (let i = 0; i < 10; i++) ctx.fillRect(38 + r() * 180, 110 + r() * 110, 8, 8);
    pen(ctx, [[20, 240], [240, 240]], { w: 5, color: a.ink, jitter: 1, rnd: r });
  },
  home(ctx, r, a) {
    pen(ctx, [[40, 130], [130, 50], [220, 130]], { w: 5, color: a.ink, jitter: 1.4, rnd: r });
    pen(ctx, [[60, 120], [60, 220], [200, 220], [200, 120]], { w: 5, color: a.ink, close: true, rnd: r });
    pen(ctx, [[112, 220], [112, 160], [148, 160], [148, 220]], { w: 4, color: a.ink, close: true, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(170, 140, 20, 20);
  },
  star(ctx, r, a) {
    ctx.fillStyle = "#f5c84c";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 - Math.PI / 2, rad = i % 2 ? 42 : 95;
      const x = 130 + Math.cos(ang) * rad, y = 130 + Math.sin(ang) * rad;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
    pen(ctx, [[130, 35], [130, 225]], { w: 0.1, color: "#f5c84c", jitter: 0, rnd: r });
  },
  warning(ctx, r, a) {
    pen(ctx, [[130, 40], [230, 200], [30, 200]], { w: 6, color: a.accent, close: true, rnd: r });
    pen(ctx, [[130, 90], [130, 150]], { w: 7, color: a.ink, jitter: 0.6, rnd: r });
    oval(ctx, 130, 176, 5, 5, { fill: a.ink });
  },
  food(ctx, r, a) {
    oval(ctx, 130, 150, 66, 62, { fill: "#d7372c", stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[130, 92], [130, 70]], { w: 5, color: "#5a7a3a", jitter: 0.6, rnd: r });
    oval(ctx, 152, 74, 18, 10, { fill: "#5a7a3a", rot: 0.5, rnd: r });
  },
  ball(ctx, r, a) {
    oval(ctx, 130, 130, 70, 70, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[70, 110], [190, 150]], { w: 4, color: a.ink, jitter: 1, rnd: r });
  },
  brain(ctx, r, a) {
    oval(ctx, 130, 130, 62, 54, { fill: "#f2b6c1", stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[130, 78], [130, 182]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    for (const [x1, y1, x2, y2] of [[100, 110, 130, 125], [140, 100, 155, 130], [105, 150, 140, 145], [150, 155, 172, 142]])
      pen(ctx, [[x1, y1], [x2, y2]], { w: 3, color: a.ink, jitter: 1, rnd: r });
  },
  trophy(ctx, r, a) {
    pen(ctx, [[85, 50], [175, 50], [165, 130], [95, 130]], { w: 5, color: "#e8b93c", close: true, rnd: r });
    ctx.fillStyle = "#e8b93c"; ctx.fillRect(95, 55, 70, 20);
    pen(ctx, [[85, 70], [55, 70], [70, 110]], { w: 4, color: "#e8b93c", jitter: 0.5, rnd: r });
    pen(ctx, [[175, 70], [205, 70], [190, 110]], { w: 4, color: "#e8b93c", jitter: 0.5, rnd: r });
    pen(ctx, [[118, 130], [112, 175], [148, 175], [142, 130]], { w: 4, color: a.ink, rnd: r });
    pen(ctx, [[90, 185], [170, 185], [170, 200], [90, 200]], { w: 4, color: a.ink, close: true, rnd: r });
  },
  crown(ctx, r, a) {
    pen(ctx, [[40, 170], [40, 90], [85, 130], [130, 70], [175, 130], [220, 90], [220, 170]], { w: 5, color: "#e8b93c", close: true, rnd: r });
    pen(ctx, [[40, 170], [220, 170]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
    oval(ctx, 130, 66, 9, 9, { fill: "#d7372c", rnd: r });
    for (const x of [70, 130, 190]) oval(ctx, x, 150, 8, 8, { fill: a.accent, rnd: r });
  },
  rocket(ctx, r, a) {
    pen(ctx, [[130, 30], [160, 90], [160, 160], [100, 160], [100, 90]], { w: 5, color: a.ink, close: true, rnd: r });
    oval(ctx, 130, 100, 14, 14, { fill: a.accent, stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[100, 120], [70, 160], [100, 160]], { w: 4, color: a.ink, close: true, rnd: r });
    pen(ctx, [[160, 120], [190, 160], [160, 160]], { w: 4, color: a.ink, close: true, rnd: r });
    for (const dx of [-14, 0, 14])
      pen(ctx, [[130 + dx, 162], [130 + dx * 1.6, 205]], { w: 4, color: "#e8763c", jitter: 1, rnd: r });
  },
  hourglass(ctx, r, a) {
    pen(ctx, [[70, 45], [190, 45]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
    pen(ctx, [[70, 215], [190, 215]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
    pen(ctx, [[80, 50], [130, 120], [80, 210]], { w: 4, color: a.ink, close: true, rnd: r });
    pen(ctx, [[180, 50], [130, 120], [180, 210]], { w: 4, color: a.ink, close: true, rnd: r });
    ctx.fillStyle = a.accent;
    ctx.beginPath(); ctx.moveTo(105, 58); ctx.lineTo(155, 58); ctx.lineTo(130, 112); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(130, 128); ctx.lineTo(172, 205); ctx.lineTo(88, 205); ctx.closePath(); ctx.fill();
  },
  key(ctx, r, a) {
    oval(ctx, 90, 100, 34, 34, { fill: "#f5d76e", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 90, 100, 12, 12, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[118, 122], [200, 195]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[175, 170], [196, 150]], { w: 5, color: a.ink, rnd: r });
    pen(ctx, [[190, 187], [211, 167]], { w: 5, color: a.ink, rnd: r });
  },
  lock(ctx, r, a) {
    pen(ctx, [[80, 110], [80, 75], [100, 55], [130, 55], [160, 75], [160, 110]], { w: 6, color: a.ink, jitter: 0.5, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(55, 110, 150, 110);
    pen(ctx, [[55, 110], [205, 110], [205, 220], [55, 220]], { w: 5, color: a.ink, close: true, rnd: r });
    oval(ctx, 130, 155, 16, 16, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[130, 168], [130, 192]], { w: 5, color: a.ink, jitter: 0, rnd: r });
  },
  target(ctx, r, a) {
    oval(ctx, 130, 130, 78, 78, { fill: "#ffffff", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 130, 130, 52, 52, { fill: a.accent, stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 130, 130, 26, 26, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 130, 130, 10, 10, { fill: a.ink, rnd: r });
    pen(ctx, [[40, 220], [118, 142]], { w: 4, color: a.ink, jitter: 0.6, rnd: r });
    pen(ctx, [[118, 142], [118, 162], [98, 142]], { w: 3, color: a.ink, close: true, rnd: r });
  },
  puzzle(ctx, r, a) {
    pen(ctx, [[60, 90], [60, 190], [160, 190], [160, 128]], { w: 5, color: a.ink, jitter: 0.8, rnd: r });
    pen(ctx, [[160, 90], [60, 90]], { w: 5, color: a.ink, jitter: 0.8, rnd: r });
    oval(ctx, 160, 110, 15, 15, { fill: a.accent, stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 110, 90, 15, 15, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(70, 102, 40, 40);
  },
  gift(ctx, r, a) {
    ctx.fillStyle = a.accent; ctx.fillRect(55, 110, 150, 110);
    pen(ctx, [[55, 110], [205, 110], [205, 220], [55, 220]], { w: 5, color: a.ink, close: true, rnd: r });
    pen(ctx, [[55, 155], [205, 155]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[122, 110], [122, 220], [138, 220], [138, 110]], { w: 4, color: "#ffffff", jitter: 0, rnd: r });
    oval(ctx, 115, 95, 18, 13, { fill: "#ffffff", stroke: a.ink, w: 3, rot: -0.4, rnd: r });
    oval(ctx, 145, 95, 18, 13, { fill: "#ffffff", stroke: a.ink, w: 3, rot: 0.4, rnd: r });
  },
  coins(ctx, r, a) {
    for (const y of [200, 178, 156, 134])
      oval(ctx, 130, y, 52, 13, { fill: "#f5d76e", stroke: a.ink, w: 3.5, rnd: r });
    oval(ctx, 192, 204, 40, 11, { fill: "#f5d76e", stroke: a.ink, w: 3, rnd: r });
  },
  calendar(ctx, r, a) {
    pen(ctx, [[45, 60], [215, 60], [215, 215], [45, 215]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    pen(ctx, [[45, 95], [215, 95]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(47, 62, 166, 31);
    for (const x of [80, 130, 180]) pen(ctx, [[x, 42], [x, 68]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    for (let i = 0; i < 6; i++) {
      const x = 60 + (i % 3) * 50, y = 110 + Math.floor(i / 3) * 40;
      ctx.fillStyle = i === 5 ? "#d7372c" : "#ffffff";
      ctx.fillRect(x, y, 24, 24);
      pen(ctx, [[x, y], [x + 24, y], [x + 24, y + 24], [x, y + 24]], { w: 2.5, color: a.ink, jitter: 0.2, rnd: r });
    }
  },
  bell(ctx, r, a) {
    ctx.fillStyle = a.accent;
    ctx.beginPath(); ctx.moveTo(70, 160); ctx.quadraticCurveTo(75, 60, 130, 55); ctx.quadraticCurveTo(185, 60, 190, 160); ctx.closePath(); ctx.fill();
    pen(ctx, [[60, 160], [200, 160]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    oval(ctx, 130, 178, 12, 12, { fill: a.ink, rnd: r });
    for (const dx of [-45, 45]) pen(ctx, [[130 + dx * 0.6, 70], [130 + dx, 42]], { w: 3, color: "#e8b93c", jitter: 0.8, rnd: r });
  },
  shield(ctx, r, a) {
    pen(ctx, [[130, 40], [210, 70], [210, 140], [130, 210], [50, 140], [50, 70]], { w: 5, color: a.ink, close: true, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(88, 100, 84, 24); ctx.fillRect(118, 70, 24, 86);
  },
  moon(ctx, r, a) {
    ctx.fillStyle = "#f5d76e";
    ctx.beginPath(); ctx.arc(140, 130, 72, Math.PI * 0.32, Math.PI * 1.68); ctx.fill();
    oval(ctx, 88, 58, 5, 5, { fill: "#e8b93c", rnd: r });
    oval(ctx, 58, 102, 4, 4, { fill: "#e8b93c", rnd: r });
    oval(ctx, 70, 175, 4, 4, { fill: "#e8b93c", rnd: r });
  },
  cloud(ctx, r, a) {
    oval(ctx, 95, 130, 46, 32, { fill: "#ffffff", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 150, 120, 44, 38, { fill: "#ffffff", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 185, 140, 34, 24, { fill: "#ffffff", stroke: a.ink, w: 4, rnd: r });
    for (const [x, y] of [[85, 195], [125, 205], [165, 195]])
      pen(ctx, [[x, y - 12], [x, y]], { w: 4, color: "#4a7fc1", jitter: 0.4, rnd: r });
  },
  fire(ctx, r, a) {
    ctx.fillStyle = "#e8763c";
    ctx.beginPath(); ctx.moveTo(130, 35);
    ctx.bezierCurveTo(185, 90, 195, 130, 175, 175);
    ctx.bezierCurveTo(160, 205, 100, 205, 85, 175);
    ctx.bezierCurveTo(65, 130, 75, 90, 130, 35);
    ctx.fill();
    ctx.fillStyle = "#f5c84c";
    ctx.beginPath(); ctx.moveTo(130, 105); ctx.bezierCurveTo(155, 135, 155, 165, 130, 185); ctx.bezierCurveTo(105, 165, 105, 135, 130, 105); ctx.fill();
  },
  globe(ctx, r, a) {
    oval(ctx, 130, 120, 75, 75, { fill: "#bfe3f2", stroke: a.ink, w: 5, rnd: r });
    oval(ctx, 118, 92, 32, 18, { fill: "#7fc98f", rnd: r });
    oval(ctx, 158, 150, 24, 14, { fill: "#7fc98f", rnd: r });
    oval(ctx, 95, 150, 18, 11, { fill: "#7fc98f", rnd: r });
    pen(ctx, [[55, 120], [205, 120]], { w: 2.5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[130, 45], [130, 195]], { w: 2.5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[90, 220], [170, 220]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
  },
  mountain(ctx, r, a) {
    pen(ctx, [[25, 210], [100, 80], [150, 165], [190, 110], [235, 210]], { w: 5, color: a.ink, close: true, jitter: 1, rnd: r });
    pen(ctx, [[88, 96], [100, 80], [112, 96], [100, 108]], { w: 4, color: "#ffffff", close: true, rnd: r });
    pen(ctx, [[180, 122], [190, 110], [200, 122], [190, 132]], { w: 4, color: "#ffffff", close: true, rnd: r });
    oval(ctx, 210, 60, 22, 22, { fill: "#f5c84c", rnd: r });
  },
  tree(ctx, r, a) {
    pen(ctx, [[130, 220], [130, 120]], { w: 7, color: "#7a5230", jitter: 0.8, rnd: r });
    oval(ctx, 130, 90, 58, 48, { fill: "#7fc98f", stroke: a.ink, w: 3.5, rnd: r });
    oval(ctx, 88, 115, 32, 26, { fill: "#7fc98f", stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 175, 118, 30, 24, { fill: "#7fc98f", stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 160, 150, 9, 9, { fill: "#d7372c", rnd: r });
    oval(ctx, 105, 140, 9, 9, { fill: "#d7372c", rnd: r });
  },
  chat(ctx, r, a) {
    pen(ctx, [[45, 55], [215, 55], [215, 150], [110, 150], [85, 195], [85, 150], [45, 150]], { w: 5, color: a.ink, close: true, jitter: 0.8, rnd: r });
    for (const x of [90, 130, 170]) oval(ctx, x, 102, 9, 9, { fill: a.accent, rnd: r });
  },
  laptop(ctx, r, a) {
    pen(ctx, [[60, 60], [200, 60], [200, 150], [60, 150]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(70, 70, 120, 70);
    pen(ctx, [[40, 150], [220, 150], [235, 190], [25, 190]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[60, 168], [200, 168]], { w: 3, color: "#ffffff", jitter: 0.3, rnd: r });
  },
  battery(ctx, r, a) {
    pen(ctx, [[50, 90], [195, 90], [195, 175], [50, 175]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[195, 115], [215, 115], [215, 150], [195, 150]], { w: 4, color: a.ink, close: true, rnd: r });
    ctx.fillStyle = a.accent;
    for (const [x, full] of [[60, 1], [95, 1], [130, 1]]) ctx.fillRect(x, 100, 28, 65);
    ctx.fillStyle = "#e5e5e5"; ctx.fillRect(165, 100, 22, 65);
    pen(ctx, [[95, 60], [110, 60], [95, 80], [110, 80]], { w: 3.5, color: "#e8b93c", close: true, jitter: 0.4, rnd: r });
  },
  medal(ctx, r, a) {
    pen(ctx, [[95, 40], [125, 95]], { w: 5, color: "#d7372c", jitter: 0.5, rnd: r });
    pen(ctx, [[165, 40], [135, 95]], { w: 5, color: "#d7372c", jitter: 0.5, rnd: r });
    oval(ctx, 130, 150, 55, 55, { fill: "#f5d76e", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 130, 150, 38, 38, { fill: "#f5c84c", stroke: a.ink, w: 2.5, rnd: r });
    pen(ctx, [[112, 150], [124, 166], [150, 134]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
  },
  clock(ctx, r, a) {
    oval(ctx, 130, 130, 72, 72, { fill: "#ffffff", stroke: a.ink, w: 5, rnd: r });
    pen(ctx, [[130, 130], [130, 82]], { w: 5, color: a.ink, rnd: r });
    pen(ctx, [[130, 130], [166, 148]], { w: 4, color: "#d7372c", rnd: r });
    oval(ctx, 130, 130, 5, 5, { fill: a.ink, rnd: r });
  },
  water(ctx, r, a) {
    pen(ctx, [[80, 50], [105, 220], [155, 220], [180, 50]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    ctx.fillStyle = "#9fd4f2"; ctx.beginPath(); ctx.moveTo(88, 95); ctx.lineTo(172, 95); ctx.lineTo(154, 216); ctx.lineTo(106, 216); ctx.closePath(); ctx.fill();
  },
  exam(ctx, r, a) {
    pen(ctx, [[70, 40], [190, 40], [190, 220], [70, 220]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    for (const y of [80, 115, 150]) pen(ctx, [[85, y], [175, y]], { w: 3, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[95, 185], [115, 205], [150, 172]], { w: 6, color: "#d7372c", jitter: 0.4, rnd: r });
  },
  bed(ctx, r, a) {
    pen(ctx, [[35, 100], [55, 100], [55, 180], [35, 180]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[55, 130], [225, 130], [225, 180]], { w: 5, color: a.ink, jitter: 0.5, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(60, 132, 160, 26);
    oval(ctx, 85, 116, 26, 12, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[45, 156], [45, 210]], { w: 6, color: a.ink, rnd: r });
    pen(ctx, [[210, 156], [210, 210]], { w: 6, color: a.ink, rnd: r });
  },
  sun(ctx, r, a) {
    oval(ctx, 130, 130, 46, 46, { fill: "#f5c84c", stroke: "#e8b93c", w: 4, rnd: r });
    for (let i = 0; i < 8; i++) {
      const t = i * Math.PI / 4;
      pen(ctx, [[130 + Math.cos(t) * 58, 130 + Math.sin(t) * 58], [130 + Math.cos(t) * 84, 130 + Math.sin(t) * 84]], { w: 4, color: "#e8b93c", jitter: 0.5, rnd: r });
    }
  },
  flower(ctx, r, a) {
    pen(ctx, [[130, 150], [124, 225]], { w: 5, color: "#4c8f4c", jitter: 0.6, rnd: r });
    oval(ctx, 106, 190, 16, 7, { fill: "#7fc98f", rot: -0.5, rnd: r });
    for (let i = 0; i < 6; i++) {
      const t = i * Math.PI / 3 - Math.PI / 2;
      oval(ctx, 130 + Math.cos(t) * 30, 118 + Math.sin(t) * 30, 18, 18, { fill: "#f2a0bd", stroke: a.ink, w: 2.5, rnd: r });
    }
    oval(ctx, 130, 118, 15, 15, { fill: "#f5c84c", stroke: a.ink, w: 2.5, rnd: r });
  },
  car(ctx, r, a) {
    pen(ctx, [[40, 165], [40, 130], [80, 130], [100, 95], [175, 95], [195, 130], [220, 130], [220, 165]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    pen(ctx, [[108, 100], [108, 130], [168, 130], [168, 100]], { w: 3.5, color: a.ink, close: true, jitter: 0.4, rnd: r });
    oval(ctx, 80, 168, 18, 18, { fill: a.ink, rnd: r });
    oval(ctx, 180, 168, 18, 18, { fill: a.ink, rnd: r });
  },
  bus(ctx, r, a) {
    pen(ctx, [[35, 95], [225, 95], [225, 165], [35, 165]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(38, 98, 184, 30);
    for (const x of [55, 105, 155, 200]) pen(ctx, [[x, 100], [x, 128]], { w: 3, color: "#ffffff", jitter: 0.2, rnd: r });
    oval(ctx, 70, 168, 16, 16, { fill: a.ink, rnd: r });
    oval(ctx, 190, 168, 16, 16, { fill: a.ink, rnd: r });
  },
  train(ctx, r, a) {
    pen(ctx, [[55, 175], [55, 70], [165, 70], [205, 110], [205, 175]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    oval(ctx, 95, 105, 22, 22, { fill: a.accent, stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[135, 90], [195, 90]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[135, 120], [195, 120]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 85, 180, 15, 15, { fill: a.ink, rnd: r });
    oval(ctx, 175, 180, 15, 15, { fill: a.ink, rnd: r });
    pen(ctx, [[35, 200], [225, 200]], { w: 6, color: a.ink, jitter: 0.5, rnd: r });
  },
  plane(ctx, r, a) {
    pen(ctx, [[40, 140], [200, 140], [230, 155], [200, 172], [40, 168]], { w: 4.5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[110, 140], [140, 85], [160, 85], [150, 140]], { w: 4, color: a.ink, close: true, jitter: 0.4, rnd: r });
    pen(ctx, [[110, 168], [135, 205], [152, 205], [148, 168]], { w: 4, color: a.ink, close: true, jitter: 0.4, rnd: r });
    oval(ctx, 60, 152, 6, 6, { fill: a.accent, rnd: r });
  },
  bike(ctx, r, a) {
    oval(ctx, 75, 165, 34, 34, { stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 185, 165, 34, 34, { stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[75, 165], [110, 110], [185, 165], [110, 165], [75, 165]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[110, 110], [150, 110], [185, 165]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[150, 110], [140, 90], [125, 90]], { w: 4, color: a.ink, jitter: 0.3, rnd: r });
  },
  road(ctx, r, a) {
    pen(ctx, [[45, 220], [105, 45], [135, 45], [195, 220]], { w: 5, color: a.ink, close: true, jitter: 0.8, rnd: r });
    for (let y = 70; y <= 200; y += 26) {
      const x = 120 + (y - 45) * 0.28;
      pen(ctx, [[x - 8, y], [x + 8, y]], { w: 5, color: "#e8b93c", jitter: 0.3, rnd: r });
    }
  },
  bridge(ctx, r, a) {
    pen(ctx, [[25, 150], [235, 150]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[30, 160], [30, 225]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[230, 160], [230, 225]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    for (const x of [70, 110, 150, 190]) pen(ctx, [[x, 150], [x, 195]], { w: 3.5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[40, 105], [235, 150]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[40, 105], [25, 150]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
  },
  cup(ctx, r, a) {
    pen(ctx, [[70, 80], [85, 200], [165, 200], [180, 80]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[180, 100], [215, 110], [210, 150], [172, 155]], { w: 4.5, color: a.ink, jitter: 0.4, rnd: r });
    ctx.fillStyle = "#b07b4f"; ctx.fillRect(85, 100, 80, 18);
    for (const dx of [-18, 18]) pen(ctx, [[130 + dx, 62], [138 + dx, 38]], { w: 3, color: "#9a9a9a", jitter: 1, rnd: r });
    oval(ctx, 130, 226, 22, 8, { fill: a.accent, rnd: r });
  },
  pizza(ctx, r, a) {
    pen(ctx, [[130, 40], [40, 200], [220, 200]], { w: 5, color: "#e8b93c", close: true, jitter: 0.8, rnd: r });
    pen(ctx, [[112, 80], [95, 115], [150, 110]], { w: 3.5, color: "#d7372c", jitter: 0.5, rnd: r });
    oval(ctx, 130, 150, 12, 12, { fill: "#d7372c", rnd: r });
    oval(ctx, 165, 175, 10, 10, { fill: "#d7372c", rnd: r });
    oval(ctx, 95, 175, 10, 10, { fill: "#d7372c", rnd: r });
  },
  apple(ctx, r, a) {
    oval(ctx, 105, 150, 42, 40, { fill: "#d7372c", stroke: a.ink, w: 3.5, rnd: r });
    oval(ctx, 158, 150, 42, 40, { fill: "#d7372c", stroke: a.ink, w: 3.5, rnd: r });
    pen(ctx, [[130, 112], [132, 85]], { w: 5, color: "#7a5230", jitter: 0.4, rnd: r });
    oval(ctx, 152, 88, 18, 9, { fill: "#7fc98f", rot: -0.5, rnd: r });
  },
  cake(ctx, r, a) {
    ctx.fillStyle = "#f7c9d4"; ctx.fillRect(60, 120, 140, 90);
    ctx.fillStyle = "#fdf1f4"; ctx.fillRect(72, 130, 116, 24);
    pen(ctx, [[60, 120], [200, 120], [200, 210], [60, 210]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[130, 120], [130, 95], [140, 88], [124, 78], [134, 68]], { w: 4, color: "#e8b93c", jitter: 0.6, rnd: r });
    oval(ctx, 134, 62, 7, 9, { fill: "#e8763c", rnd: r });
  },
  candy(ctx, r, a) {
    oval(ctx, 130, 130, 42, 42, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    for (const s of [-1, 1]) {
      pen(ctx, [[130 + s * 40, 118], [178 + s * 12, 92]], { w: 5, color: a.ink, jitter: 0.5, rnd: r });
      pen(ctx, [[178 + s * 12, 92], [196 + s * 8, 104], [184 + s * 6, 118], [200 + s * 6, 130], [184 + s * 6, 142], [196 + s * 8, 156], [178 + s * 12, 168]], { w: 3.5, color: a.ink, jitter: 0.6, rnd: r });
    }
    pen(ctx, [[112, 112], [148, 148]], { w: 3, color: "#ffffff", jitter: 0.4, rnd: r });
  },
  pill(ctx, r, a) {
    ctx.fillStyle = "#d7372c"; ctx.beginPath(); ctx.roundRect(60, 105, 90, 50, 25); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.roundRect(110, 105, 90, 50, 25); ctx.fill();
    pen(ctx, [[50, 105], [200, 105], [200, 155], [50, 155]], { w: 4, color: a.ink, close: true, jitter: 0.5, rnd: r });
  },
  doctor(ctx, r, a) {
    pen(ctx, [[95, 55], [95, 120], [130, 160]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
    pen(ctx, [[165, 55], [165, 120], [130, 160]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
    oval(ctx, 130, 185, 30, 30, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 130, 185, 12, 12, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[160, 185], [205, 185], [205, 220]], { w: 4, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[100, 55], [160, 55]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
  },
  tooth(ctx, r, a) {
    ctx.fillStyle = "#f7e4d4";
    ctx.beginPath(); ctx.moveTo(75, 70); ctx.bezierCurveTo(75, 40, 185, 40, 185, 70); ctx.bezierCurveTo(195, 120, 170, 130, 165, 175); ctx.bezierCurveTo(160, 215, 140, 215, 140, 175); ctx.bezierCurveTo(138, 150, 122, 150, 120, 175); ctx.bezierCurveTo(118, 215, 98, 215, 95, 175); ctx.bezierCurveTo(88, 130, 70, 120, 75, 70); ctx.fill();
    ctx.strokeStyle = a.ink; ctx.lineWidth = 4; ctx.stroke();
  },
  eye(ctx, r, a) {
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(50, 130); ctx.quadraticCurveTo(130, 60, 210, 130); ctx.quadraticCurveTo(130, 200, 50, 130); ctx.fill();
    pen(ctx, [[50, 130], [210, 130]], { w: 4, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 130, 130, 34, 34, { fill: "#7fc3e8", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 130, 130, 14, 14, { fill: a.ink, rnd: r });
    oval(ctx, 140, 118, 6, 6, { fill: "#ffffff", rnd: r });
  },
  ear(ctx, r, a) {
    ctx.fillStyle = "#f7c9d4";
    ctx.beginPath(); ctx.moveTo(100, 60); ctx.quadraticCurveTo(200, 55, 190, 140); ctx.quadraticCurveTo(185, 175, 150, 195); ctx.quadraticCurveTo(120, 210, 115, 175); ctx.quadraticCurveTo(110, 150, 95, 140); ctx.quadraticCurveTo(60, 110, 100, 60); ctx.fill();
    pen(ctx, [[120, 95], [150, 120], [135, 150]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
  },
  hand(ctx, r, a) {
    ctx.fillStyle = "#f7c9d4";
    ctx.beginPath(); ctx.roundRect(90, 100, 80, 95, 24); ctx.fill();
    for (const x of [92, 114, 136, 158]) { ctx.beginPath(); ctx.roundRect(x, 55, 18, 62, 9); ctx.fill(); }
    for (const x of [92, 114, 136, 158]) pen(ctx, [[x, 80], [x, 55], [x + 18, 55], [x + 18, 78]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[92, 80], [92, 190], [172, 190], [172, 80]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
  },
  muscle(ctx, r, a) {
    pen(ctx, [[60, 200], [90, 140], [130, 150]], { w: 26, color: "#f7c9d4", jitter: 0.5, rnd: r });
    pen(ctx, [[130, 150], [175, 90], [195, 130], [170, 165], [130, 150]], { w: 26, color: "#f7c9d4", jitter: 0.5, rnd: r });
    oval(ctx, 182, 118, 26, 26, { fill: "#f7c9d4", stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[150, 100], [170, 108], [158, 122]], { w: 3, color: "#d7372c", jitter: 0.4, rnd: r });
  },
  weight(ctx, r, a) {
    pen(ctx, [[80, 130], [180, 130]], { w: 8, color: a.ink, jitter: 0.2, rnd: r });
    for (const x of [45, 68, 178, 201]) { ctx.fillStyle = a.ink; ctx.fillRect(x, 85, 18, 90); }
    pen(ctx, [[42, 100], [42, 160]], { w: 4, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[218, 100], [218, 160]], { w: 4, color: a.ink, jitter: 0.2, rnd: r });
  },
  yoga(ctx, r, a) {
    oval(ctx, 130, 75, 24, 26, { fill: "#f7c9d4", stroke: a.ink, w: 3.5, rnd: r });
    pen(ctx, [[130, 100], [130, 150]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[130, 130], [95, 160], [70, 190]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[130, 130], [165, 160], [190, 190]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[70, 190], [130, 170], [190, 190]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[100, 105], [80, 145]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[160, 105], [180, 145]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
  },
  shoe(ctx, r, a) {
    pen(ctx, [[55, 190], [55, 130], [90, 130], [100, 100], [150, 105], [175, 140], [215, 150], [215, 190]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(60, 155, 150, 30);
    for (const x of [115, 135]) pen(ctx, [[x, 105], [x + 8, 135]], { w: 3.5, color: "#ffffff", jitter: 0.3, rnd: r });
    pen(ctx, [[55, 190], [215, 190]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
  },
  flag(ctx, r, a) {
    pen(ctx, [[70, 35], [70, 225]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    ctx.fillStyle = a.accent;
    ctx.beginPath(); ctx.moveTo(74, 45); ctx.quadraticCurveTo(130, 30, 150, 55); ctx.quadraticCurveTo(175, 80, 205, 65); ctx.lineTo(200, 125); ctx.quadraticCurveTo(170, 140, 148, 118); ctx.quadraticCurveTo(125, 95, 74, 110); ctx.closePath(); ctx.fill();
  },
  map(ctx, r, a) {
    pen(ctx, [[45, 65], [100, 45], [160, 70], [215, 50], [215, 195], [160, 215], [100, 190], [45, 210]], { w: 5, color: a.ink, close: true, jitter: 0.7, rnd: r });
    pen(ctx, [[100, 45], [100, 190]], { w: 3, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[160, 70], [160, 215]], { w: 3, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[60, 130], [90, 110], [130, 140], [180, 120]], { w: 3.5, color: "#d7372c", jitter: 0.6, rnd: r });
    oval(ctx, 180, 120, 8, 8, { fill: "#d7372c", rnd: r });
  },
  anchor(ctx, r, a) {
    oval(ctx, 130, 55, 18, 18, { stroke: a.ink, w: 5, rnd: r });
    pen(ctx, [[130, 73], [130, 210]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[95, 105], [165, 105]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[55, 150], [70, 150], [90, 190], [130, 212], [170, 190], [190, 150], [205, 150]], { w: 5, color: a.ink, jitter: 0.6, rnd: r });
  },
  boat(ctx, r, a) {
    pen(ctx, [[55, 150], [205, 150], [180, 195], [80, 195]], { w: 5, color: a.ink, close: true, jitter: 0.6, rnd: r });
    pen(ctx, [[130, 150], [130, 55]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    ctx.fillStyle = a.accent; ctx.beginPath(); ctx.moveTo(134, 60); ctx.quadraticCurveTo(195, 95, 134, 140); ctx.closePath(); ctx.fill();
    pen(ctx, [[126, 70], [90, 100], [126, 135]], { w: 3.5, color: a.ink, jitter: 0.5, rnd: r });
    for (const x of [40, 100, 160, 220]) pen(ctx, [[x - 15, 210], [x, 202], [x + 15, 210]], { w: 3, color: "#4a7fc1", jitter: 0.6, rnd: r });
  },
  fish(ctx, r, a) {
    ctx.fillStyle = "#7fc3e8";
    ctx.beginPath(); ctx.moveTo(60, 130); ctx.quadraticCurveTo(120, 70, 185, 130); ctx.quadraticCurveTo(120, 190, 60, 130); ctx.fill();
    pen(ctx, [[60, 130], [185, 130]], { w: 3.5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[190, 130], [225, 105], [225, 155], [190, 130]], { w: 4, color: a.ink, close: true, jitter: 0.5, rnd: r });
    oval(ctx, 88, 122, 8, 8, { fill: a.ink, rnd: r });
    pen(ctx, [[130, 105], [140, 85], [150, 108]], { w: 3.5, color: a.ink, jitter: 0.4, rnd: r });
  },
  bird(ctx, r, a) {
    oval(ctx, 130, 150, 45, 38, { fill: "#8fc9e8", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 172, 118, 22, 20, { fill: "#8fc9e8", stroke: a.ink, w: 3.5, rnd: r });
    pen(ctx, [[192, 118], [212, 122], [192, 130]], { w: 3.5, color: "#e8763c", jitter: 0.3, rnd: r });
    oval(ctx, 176, 114, 4, 4, { fill: a.ink, rnd: r });
    pen(ctx, [[110, 145], [75, 110], [60, 135]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
    pen(ctx, [[120, 155], [90, 185], [105, 200]], { w: 3.5, color: "#e8763c", jitter: 0.4, rnd: r });
    pen(ctx, [[145, 188], [150, 210]], { w: 3.5, color: "#e8763c", jitter: 0.3, rnd: r });
  },
  cat(ctx, r, a) {
    oval(ctx, 130, 140, 52, 44, { fill: "#f2b6c1", stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[92, 112], [82, 72], [118, 95]], { w: 4, color: "#f2b6c1", close: true, jitter: 0.4, rnd: r });
    pen(ctx, [[168, 112], [178, 72], [142, 95]], { w: 4, color: "#f2b6c1", close: true, jitter: 0.4, rnd: r });
    oval(ctx, 112, 135, 6, 7, { fill: a.ink, rnd: r });
    oval(ctx, 148, 135, 6, 7, { fill: a.ink, rnd: r });
    pen(ctx, [[124, 152], [130, 158], [136, 152]], { w: 3, color: a.ink, jitter: 0.2, rnd: r });
    for (const s of [-1, 1]) for (const dy of [-4, 4]) pen(ctx, [[168 + s * 8, 145 + dy], [205 + s * 10, 140 + dy * 2]], { w: 2.5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[185, 150], [225, 120], [215, 165]], { w: 5, color: "#f2b6c1", jitter: 0.6, rnd: r });
  },
  dog(ctx, r, a) {
    oval(ctx, 130, 140, 55, 46, { fill: "#e8c99a", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 95, 105, 16, 26, { fill: "#c9a06a", rot: 0.5, rnd: r });
    oval(ctx, 165, 105, 16, 26, { fill: "#c9a06a", rot: -0.5, rnd: r });
    oval(ctx, 112, 138, 6, 7, { fill: a.ink, rnd: r });
    oval(ctx, 148, 138, 6, 7, { fill: a.ink, rnd: r });
    oval(ctx, 130, 165, 13, 10, { fill: a.ink, rnd: r });
    pen(ctx, [[188, 140], [222, 130], [214, 165]], { w: 5, color: "#e8c99a", jitter: 0.5, rnd: r });
    pen(ctx, [[72, 140], [38, 130], [46, 165]], { w: 5, color: "#e8c99a", jitter: 0.5, rnd: r });
  },
  butterfly(ctx, r, a) {
    oval(ctx, 90, 105, 40, 48, { fill: "#f2a0bd", stroke: a.ink, w: 3.5, rot: -0.5, rnd: r });
    oval(ctx, 170, 105, 40, 48, { fill: "#f2a0bd", stroke: a.ink, w: 3.5, rot: 0.5, rnd: r });
    oval(ctx, 95, 175, 30, 34, { fill: "#f2d76e", stroke: a.ink, w: 3.5, rot: -0.3, rnd: r });
    oval(ctx, 165, 175, 30, 34, { fill: "#f2d76e", stroke: a.ink, w: 3.5, rot: 0.3, rnd: r });
    pen(ctx, [[130, 90], [130, 195]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[124, 90], [108, 62]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[136, 90], [152, 62]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 88, 100, 9, 9, { fill: "#d7372c", rnd: r });
    oval(ctx, 172, 100, 9, 9, { fill: "#d7372c", rnd: r });
  },
  bee(ctx, r, a) {
    oval(ctx, 130, 140, 52, 38, { fill: "#f5c84c", stroke: a.ink, w: 4, rnd: r });
    for (const x of [100, 135, 170]) { ctx.fillStyle = a.ink; ctx.fillRect(x - 5, 104, 10, 72); }
    oval(ctx, 92, 130, 22, 16, { fill: "#ffffff", stroke: a.ink, w: 3, rot: -0.5, rnd: r });
    oval(ctx, 168, 130, 22, 16, { fill: "#ffffff", stroke: a.ink, w: 3, rot: 0.5, rnd: r });
    oval(ctx, 80, 140, 16, 14, { fill: a.ink, rnd: r });
    pen(ctx, [[180, 150], [210, 165]], { w: 3, color: a.ink, jitter: 0.4, rnd: r });
  },
  egg(ctx, r, a) {
    ctx.fillStyle = "#fdf1e0";
    ctx.beginPath(); ctx.ellipse(130, 140, 58, 75, 0, 0, Math.PI * 2); ctx.fill();
    pen(ctx, [[80, 120], [90, 75], [130, 62], [172, 78], [180, 122]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
    pen(ctx, [[180, 150], [172, 195], [130, 216], [88, 196], [80, 150]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
  },
  seed(ctx, r, a) {
    pen(ctx, [[130, 55], [110, 110], [115, 180], [148, 190], [150, 110], [130, 55]], { w: 4, color: "#b07b4f", close: true, jitter: 0.6, rnd: r });
    ctx.fillStyle = "#b07b4f"; ctx.fillRect(114, 108, 34, 80);
    pen(ctx, [[105, 185], [155, 185]], { w: 3.5, color: "#8a5d33", jitter: 0.4, rnd: r });
    pen(ctx, [[130, 60], [138, 40]], { w: 3, color: "#7a5230", jitter: 0.4, rnd: r });
  },
  sprout(ctx, r, a) {
    pen(ctx, [[60, 205], [200, 205]], { w: 5, color: "#b07b4f", jitter: 0.6, rnd: r });
    ctx.fillStyle = "#b07b4f"; ctx.fillRect(70, 195, 120, 12);
    pen(ctx, [[130, 195], [130, 130]], { w: 5, color: "#4c8f4c", jitter: 0.4, rnd: r });
    pen(ctx, [[130, 145], [95, 120], [95, 90], [128, 118]], { w: 3.5, color: "#7fc98f", close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[130, 130], [165, 105], [165, 75], [132, 103]], { w: 3.5, color: "#7fc98f", close: true, jitter: 0.5, rnd: r });
  },
  leaf(ctx, r, a) {
    pen(ctx, [[70, 190], [110, 80], [170, 60], [190, 110], [150, 195], [70, 190]], { w: 4, color: "#4c8f4c", close: true, jitter: 0.7, rnd: r });
    pen(ctx, [[75, 185], [130, 135], [170, 75]], { w: 3, color: "#4c8f4c", jitter: 0.4, rnd: r });
    for (const t of [0.3, 0.55, 0.8]) {
      const mx = 75 + 95 * t, my = 185 - 110 * t;
      pen(ctx, [[mx, my], [mx + 28, my + 6]], { w: 2.5, color: "#4c8f4c", jitter: 0.3, rnd: r });
    }
  },
  rainbow(ctx, r, a) {
    for (const [i, c] of ["#d7372c", "#e8b93c", "#f5d76e", "#7fc98f", "#8fc9e8"].entries()) {
      ctx.strokeStyle = c; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(130, 210, 130 - i * 14, Math.PI, 0); ctx.stroke();
    }
  },
  storm(ctx, r, a) {
    oval(ctx, 90, 105, 42, 30, { fill: "#8a8f98", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 145, 95, 44, 34, { fill: "#8a8f98", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 185, 115, 32, 24, { fill: "#8a8f98", stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[140, 140], [115, 180], [140, 182], [118, 225]], { w: 5, color: "#f5c84c", close: true, jitter: 0.5, rnd: r });
    for (const x of [70, 200]) pen(ctx, [[x - 6, 150], [x + 6, 128]], { w: 3, color: "#4a7fc1", jitter: 0.6, rnd: r });
  },
  snow(ctx, r, a) {
    for (const [cx, cy, s] of [[95, 95, 1], [185, 90, 0.8], [130, 180, 1.1]]) {
      for (let i = 0; i < 6; i++) {
        const t = i * Math.PI / 3;
        pen(ctx, [[cx, cy], [cx + Math.cos(t) * 34 * s, cy + Math.sin(t) * 34 * s]], { w: 3.5, color: "#8fc9e8", jitter: 0.3, rnd: r });
      }
      oval(ctx, cx, cy, 7 * s, 7 * s, { fill: "#8fc9e8", rnd: r });
    }
  },
  umbrella(ctx, r, a) {
    ctx.fillStyle = a.accent;
    ctx.beginPath(); ctx.moveTo(35, 135); ctx.arc(130, 135, 95, Math.PI, 0); ctx.closePath(); ctx.fill();
    pen(ctx, [[35, 135], [60, 118], [95, 132], [130, 116], [165, 132], [200, 118], [225, 135]], { w: 4, color: a.ink, jitter: 0.5, rnd: r });
    pen(ctx, [[130, 40], [130, 190]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[130, 190], [115, 215], [135, 222]], { w: 4, color: a.ink, jitter: 0.3, rnd: r });
  },
  chair(ctx, r, a) {
    ctx.fillStyle = a.accent; ctx.fillRect(92, 97, 78, 50);
    pen(ctx, [[90, 45], [90, 150]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[88, 150], [175, 150], [175, 225]], { w: 5, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[170, 150], [170, 225]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[95, 150], [95, 225]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
  },
  table(ctx, r, a) {
    ctx.fillStyle = "#b07b4f"; ctx.fillRect(42, 96, 176, 10);
    pen(ctx, [[40, 101], [220, 101]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[55, 106], [55, 210]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[205, 106], [205, 210]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[130, 106], [130, 185]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
  },
  door(ctx, r, a) {
    pen(ctx, [[70, 40], [190, 40], [190, 220], [70, 220]], { w: 5, color: "#b07b4f", close: true, jitter: 0.6, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(76, 48, 108, 166);
    oval(ctx, 170, 135, 6, 6, { fill: "#f5d76e", rnd: r });
    pen(ctx, [[100, 48], [100, 214]], { w: 3, color: a.ink, jitter: 0.3, rnd: r });
  },
  window(ctx, r, a) {
    pen(ctx, [[50, 55], [210, 55], [210, 185], [50, 185]], { w: 6, color: "#b07b4f", close: true, jitter: 0.5, rnd: r });
    ctx.fillStyle = "#bfe3f2"; ctx.fillRect(58, 63, 144, 114);
    pen(ctx, [[130, 63], [130, 177]], { w: 4, color: "#b07b4f", jitter: 0.3, rnd: r });
    pen(ctx, [[58, 120], [202, 120]], { w: 4, color: "#b07b4f", jitter: 0.3, rnd: r });
    oval(ctx, 185, 80, 12, 12, { fill: "#f5c84c", rnd: r });
    oval(ctx, 95, 150, 26, 14, { fill: "#7fc98f", rnd: r });
  },
  ladder(ctx, r, a) {
    pen(ctx, [[90, 40], [70, 220]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    pen(ctx, [[170, 40], [190, 220]], { w: 6, color: a.ink, jitter: 0.4, rnd: r });
    for (const y of [60, 100, 140, 180]) {
      const t = (y - 40) / 180;
      pen(ctx, [[90 - 20 * t, y], [170 + 20 * t, y]], { w: 5, color: "#e8b93c", jitter: 0.3, rnd: r });
    }
  },
  tool(ctx, r, a) {
    pen(ctx, [[55, 45], [85, 45], [85, 75], [70, 75]], { w: 4.5, color: "#8a8f98", close: true, jitter: 0.4, rnd: r });
    pen(ctx, [[70, 75], [165, 175]], { w: 8, color: "#b07b4f", jitter: 0.4, rnd: r });
    pen(ctx, [[195, 50], [175, 80], [160, 65], [150, 95], [175, 110], [205, 80], [215, 55]], { w: 5, color: "#8a8f98", close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[160, 95], [95, 200]], { w: 8, color: "#b07b4f", jitter: 0.4, rnd: r });
  },
  bulb(ctx, r, a) {
    pen(ctx, [[130, 25], [130, 55]], { w: 4, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[112, 55], [148, 55], [142, 75], [118, 75]], { w: 4, color: "#8a8f98", close: true, jitter: 0.4, rnd: r });
    oval(ctx, 130, 115, 38, 45, { fill: "#f5d76e", stroke: "#e8b93c", w: 4, rnd: r });
    pen(ctx, [[120, 95], [130, 112], [140, 95]], { w: 3, color: "#e8b93c", jitter: 0.4, rnd: r });
    for (const [dx, dy] of [[-60, -30], [60, -30], [0, -70]]) pen(ctx, [[130, 115], [130 + dx, 115 + dy]], { w: 3, color: "#e8b93c", jitter: 1, rnd: r });
  },
  plug(ctx, r, a) {
    ctx.fillStyle = "#f7f7f7"; ctx.fillRect(60, 100, 80, 60);
    pen(ctx, [[60, 100], [140, 100], [140, 160], [60, 160]], { w: 4.5, color: a.ink, close: true, jitter: 0.4, rnd: r });
    for (const y of [118, 142]) pen(ctx, [[140, y], [185, y]], { w: 6, color: "#e8b93c", jitter: 0.3, rnd: r });
    pen(ctx, [[60, 122], [30, 122]], { w: 5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[60, 138], [30, 138]], { w: 5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[30, 112], [30, 148]], { w: 4, color: a.ink, jitter: 0.3, rnd: r });
  },
  robot(ctx, r, a) {
    pen(ctx, [[95, 85], [165, 85], [165, 155], [95, 155]], { w: 5, color: "#8a8f98", close: true, jitter: 0.5, rnd: r });
    pen(ctx, [[110, 55], [150, 55]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 130, 45, 8, 8, { fill: "#d7372c", rnd: r });
    oval(ctx, 115, 110, 10, 12, { fill: "#8fc9e8", stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 145, 110, 10, 12, { fill: "#8fc9e8", stroke: a.ink, w: 3, rnd: r });
    pen(ctx, [[112, 138], [148, 138]], { w: 3.5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[95, 100], [65, 120], [70, 150]], { w: 4.5, color: "#8a8f98", jitter: 0.4, rnd: r });
    pen(ctx, [[165, 100], [195, 120], [190, 150]], { w: 4.5, color: "#8a8f98", jitter: 0.4, rnd: r });
    pen(ctx, [[112, 155], [112, 205]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[148, 155], [148, 205]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[100, 205], [124, 205]], { w: 6, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[136, 205], [160, 205]], { w: 6, color: a.ink, jitter: 0.2, rnd: r });
  },
  gear(ctx, r, a) {
    oval(ctx, 130, 130, 55, 55, { stroke: a.ink, w: 8, rnd: r });
    oval(ctx, 130, 130, 22, 22, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    for (let i = 0; i < 8; i++) {
      const t = i * Math.PI / 4;
      ctx.fillStyle = a.ink; ctx.fillRect(130 + Math.cos(t) * 52 - 7, 130 + Math.sin(t) * 52 - 7, 14, 14);
    }
  },
  magnet(ctx, r, a) {
    ctx.strokeStyle = "#d7372c"; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.arc(130, 120, 48, Math.PI, Math.PI * 1.9); ctx.stroke();
    for (const s of [-1, 1]) { ctx.fillStyle = "#8a8f98"; ctx.fillRect(130 + s * 48 - 11, 120, 22, 42); }
    for (const [x, y] of [[100, 200], [160, 200], [118, 225], [148, 225]]) pen(ctx, [[x - 10, y], [x + 10, y]], { w: 3, color: "#8a8f98", jitter: 0.4, rnd: r });
  },
  atom(ctx, r, a) {
    oval(ctx, 130, 130, 12, 12, { fill: "#d7372c", rnd: r });
    for (const t of [0, 0.6, 1.2]) {
      ctx.save(); ctx.translate(130, 130); ctx.rotate(t);
      ctx.strokeStyle = a.ink; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.ellipse(0, 0, 85, 30, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    oval(ctx, 130, 45, 6, 6, { fill: a.accent, rnd: r });
  },
  dna(ctx, r, a) {
    for (let y = 45; y <= 215; y += 17) {
      const x1 = 95 + Math.sin(y * 0.09) * 30, x2 = 165 - Math.sin(y * 0.09) * 30;
      pen(ctx, [[x1, y], [x2, y]], { w: 3.5, color: "#8a8f98", jitter: 0.3, rnd: r });
    }
    for (let y = 45; y <= 215; y += 6) {
      oval(ctx, 95 + Math.sin(y * 0.09) * 30, y, 2.5, 2.5, { fill: "#d7372c", rnd: r });
      oval(ctx, 165 - Math.sin(y * 0.09) * 30, y, 2.5, 2.5, { fill: "#8fc9e8", rnd: r });
    }
  },
  telescope(ctx, r, a) {
    pen(ctx, [[80, 100], [175, 55]], { w: 20, color: "#8a8f98", jitter: 0.3, rnd: r });
    pen(ctx, [[170, 50], [200, 40]], { w: 26, color: a.accent, jitter: 0.3, rnd: r });
    pen(ctx, [[90, 120], [110, 130]], { w: 16, color: "#8a8f98", jitter: 0.3, rnd: r });
    pen(ctx, [[110, 125], [95, 210]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[75, 210], [115, 210]], { w: 7, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 50, 55, 5, 5, { fill: "#f5c84c", rnd: r });
    oval(ctx, 35, 85, 4, 4, { fill: "#f5c84c", rnd: r });
  },
  camera(ctx, r, a) {
    pen(ctx, [[45, 90], [105, 90], [115, 70], [150, 70], [160, 90], [215, 90], [215, 190], [45, 190]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    oval(ctx, 130, 140, 42, 38, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 130, 140, 20, 18, { fill: "#ffffff", stroke: a.ink, w: 3, rnd: r });
    oval(ctx, 190, 105, 7, 7, { fill: "#d7372c", rnd: r });
  },
  music(ctx, r, a) {
    oval(ctx, 90, 185, 26, 18, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 175, 170, 26, 18, { fill: a.accent, stroke: a.ink, w: 4, rnd: r });
    pen(ctx, [[115, 180], [115, 70]], { w: 5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[200, 165], [200, 55]], { w: 5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[115, 70], [200, 55]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
  },
  guitar(ctx, r, a) {
    oval(ctx, 120, 175, 55, 50, { fill: "#b07b4f", stroke: a.ink, w: 4, rnd: r });
    oval(ctx, 120, 175, 20, 18, { fill: "#3a2a1a", rnd: r });
    pen(ctx, [[128, 132], [150, 45]], { w: 10, color: "#b07b4f", jitter: 0.3, rnd: r });
    pen(ctx, [[142, 38], [162, 38]], { w: 12, color: "#3a2a1a", jitter: 0.3, rnd: r });
    for (const dx of [-4, 4]) pen(ctx, [[124 + dx, 195], [150 + dx, 45]], { w: 1.5, color: "#f5d76e", jitter: 0.2, rnd: r });
  },
  mic(ctx, r, a) {
    oval(ctx, 130, 85, 32, 40, { fill: "#8a8f98", stroke: a.ink, w: 4, rnd: r });
    for (const y of [70, 85, 100]) pen(ctx, [[108, y], [152, y]], { w: 2.5, color: a.ink, jitter: 0.2, rnd: r });
    pen(ctx, [[130, 125], [130, 185]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[105, 185], [155, 185]], { w: 7, color: a.ink, jitter: 0.3, rnd: r });
    for (const s of [-1, 1]) pen(ctx, [[130 + s * 34, 70], [130 + s * 55, 45]], { w: 3, color: "#4a7fc1", jitter: 0.5, rnd: r });
  },
  headphone(ctx, r, a) {
    pen(ctx, [[60, 140], [60, 100], [130, 45], [200, 100], [200, 140]], { w: 7, color: a.ink, jitter: 0.5, rnd: r });
    for (const s of [-1, 1]) {
      ctx.fillStyle = a.accent; ctx.beginPath(); ctx.roundRect(130 + s * 70 - 20, 130, 40, 62, 16); ctx.fill();
      pen(ctx, [[110 + s * 70, 130], [150 + s * 70, 130], [150 + s * 70, 192], [110 + s * 70, 192]], { w: 4, color: a.ink, close: true, jitter: 0.4, rnd: r });
    }
  },
  tv(ctx, r, a) {
    pen(ctx, [[45, 60], [215, 60], [215, 175], [45, 175]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    ctx.fillStyle = a.accent; ctx.fillRect(55, 70, 150, 95);
    pen(ctx, [[110, 175], [95, 210], [165, 210], [150, 175]], { w: 4.5, color: a.ink, close: true, jitter: 0.4, rnd: r });
    pen(ctx, [[85, 210], [175, 210]], { w: 5, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 205, 168, 4, 4, { fill: "#d7372c", rnd: r });
  },
  bank(ctx, r, a) {
    pen(ctx, [[40, 110], [130, 50], [220, 110]], { w: 5, color: a.ink, close: true, jitter: 0.5, rnd: r });
    for (const x of [60, 105, 150, 195]) pen(ctx, [[x, 112], [x, 195]], { w: 5, color: "#b07b4f", jitter: 0.3, rnd: r });
    pen(ctx, [[40, 195], [220, 195]], { w: 6, color: a.ink, jitter: 0.3, rnd: r });
    pen(ctx, [[40, 112], [220, 112]], { w: 4, color: a.ink, jitter: 0.3, rnd: r });
    oval(ctx, 130, 82, 14, 14, { fill: "#f5d76e", stroke: a.ink, w: 3, rnd: r });
  },
};

export const PROP_NAMES = Object.keys(PROPS);

export function drawProp(dir, file, name, palette, seed) {
  const ctx = makeCanvas(260, 260);
  const a = palette.mono ? { ink: "#1a1a1a", accent: "#1a1a1a" } : { ink: palette.ink, accent: palette.accent };
  (PROPS[name] || PROPS.star)(ctx, mulberry32(seed), a);
  save(ctx, dir, file);
}

// ---------- keyword maps (EN + HI) ----------
const PROP_WORDS = {
  money: ["money", "cash", "dollar", "rupee", "price", "cost", "rich", "buy", "sell", "pay", "profit", "loss", "budget", "market", "पैसा", "रुपया", "बाज़ार", "बाजार", "महंगा", "बचत"],
  phone: ["phone", "mobile", "call", "app", "screen", "message", "text", "social", "notification", "scroll", "फ़ोन", "मोबाइल", "कॉल", "स्क्रीन", "मैसेज"],
  idea: ["idea", "think", "learn", "discover", "invent", "brain", "mind", "smart", "knowledge", "science", "सोच", "विचार", "दिमाग", "सीख", "ज्ञान"],
  heart: ["love", "heart", "feel", "feeling", "happy", "sad", "care", "friend", "emotion", "प्यार", "दिल", "महसूस", "खुश", "दोस्त", "दुख", "दुःख"],
  time: ["time", "year", "day", "hour", "minute", "fast", "slow", "old", "history", "century", "समय", "साल", "इतिहास", "पुराना", "घंटा"],
  chart: ["grow", "growth", "rise", "fall", "drop", "increase", "decrease", "chart", "data", "statistic", "percent", "score", "बढ़", "गिर", "आंकड़े", "प्रतिशत"],
  book: ["book", "read", "study", "school", "story", "write", "learn", "exam", "किताब", "पढ़", "कहानी", "स्कूल", "परीक्षा"],
  city: ["city", "street", "town", "world", "country", "place", "building", "population", "शहर", "दुनिया", "देश", "गांव", "गाँव"],
  home: ["home", "house", "family", "live", "room", "parents", "mother", "father", "घर", "परिवार", "कमरा", "मां", "माँ", "पिता"],
  star: ["star", "dream", "goal", "win", "success", "best", "top", "hero", "champion", "सपना", "सफल", "जीत", "हीरो", "मैदान"],
  warning: ["risk", "danger", "careful", "warning", "problem", "fail", "lose", "afraid", "fear", "stop", "wrong", "mistake", "खतरा", "डर", "समस्या", "हार", "गलती", "रुको"],
  food: ["food", "eat", "health", "body", "sleep", "tired", "energy", "खाना", "सेहत", "नींद", "सुस्त", "भोजन"],
  ball: ["game", "play", "sport", "ball", "cricket", "team", "match", "खेल", "गेंद", "मैच", "टीम"],
  brain: ["brain", "mind", "memory", "remember", "forget", "smart", "intel", "दिमाग", "याद", "भूल", "स्मरण"],
  trophy: ["trophy", "win", "award", "prize", "champion", "achieve", "victory", "जीत", "इनाम", "सफल", "चैंपियन"],
  crown: ["king", "queen", "boss", "leader", "top", "rule", "power", "राजा", "रानी", "मालिक", "ताकत"],
  rocket: ["rocket", "launch", "grow", "fast", "boost", "speed", "rise", "sky", "space", "उफान", "तेज़ी", "रॉकेट"],
  hourglass: ["wait", "patience", "deadline", "urgent", "soon", "later", "left", "इंतज़ार", "देर", "जल्दी", "समय"],
  key: ["key", "secret", "answer", "solution", "unlock", "access", "formula", "चाबी", "राज़", "हल"],
  lock: ["lock", "secure", "safe", "protect", "private", "password", "बंद", "सुरक्षित", "ताला"],
  target: ["target", "goal", "aim", "focus", "hit", "plan", "लक्ष्य", "मंज़िल", "निशाना"],
  puzzle: ["puzzle", "mystery", "confus", "complicated", "tricky", "पहेली", "उलझन", "मुश्किल"],
  gift: ["gift", "reward", "bonus", "free", "present", "offer", "तोहफ़ा", "इनाम", "उपहार"],
  coins: ["save", "saving", "collect", "wealth", "rich", "pile", "बचत", "संचय", "दौलत", "जमा"],
  calendar: ["day", "week", "month", "year", "schedule", "routine", "habit", "daily", "दिन", "हफ़्ता", "महीना", "आदत", "रोज़"],
  bell: ["alarm", "warning", "notice", "announce", "alert", "घंटी", "ऐलान", "चेतावनी"],
  shield: ["protect", "safe", "defend", "guard", "immune", "बचाव", "सुरक्षा", "ढाल"],
  moon: ["night", "sleep", "dream", "rest", "dark", "evening", "रात", "नींद", "सपना", "चाँद"],
  cloud: ["weather", "mood", "stress", "rain", "worry", "sad", "मौसम", "टेंशन", "उदास", "बादल"],
  fire: ["burn", "passion", "angry", "hot", "trend", "viral", "आग", "गुस्सा", "जोश", "वायरल"],
  globe: ["world", "global", "country", "earth", "international", "travel", "दुनिया", "विश्व", "देश", "घूम"],
  mountain: ["challenge", "hard", "difficult", "climb", "obstacle", "overcome", "मुश्किल", "चढ़ाई", "पहाड़", "तकलीफ"],
  tree: ["grow", "nature", "root", "branch", "develop", "plant", "पेड़", "बीज", "जड़", "बढ़"],
  chat: ["talk", "speak", "say", "tell", "discuss", "message", "conversation", "बात", "बोल", "बातचीत"],
  laptop: ["computer", "work", "office", "job", "study", "online", "type", "काम", "लैपटॉप", "ऑफिस"],
  battery: ["energy", "tired", "charge", "power", "drain", "recharge", "ऊर्जा", "थक", "बैटरी", "चार्ज"],
  medal: ["medal", "honor", "first", "winner", "rank", "score", "सम्मान", "जीत", "पदक"],
  clock: ["clock", "watch", "oclock", "hour", "minute", "punctual", "घड़ी", "समय पर"],
  water: ["water", "drink", "thirst", "hydrat", "glass", "पानी", "प्यास", "तरल"],
  exam: ["exam", "test", "paper", "result", "marks", "grade", "quiz", "syllabus", "परीक्षा", "पेपर", "अंक", "परिणाम", "रिज़ल्ट"],
  bed: ["bed", "sleep", "nap", "rest", "tired", "lazy", "relax", "बिस्तर", "सोना", "नींद", "आराम", "थक"],
  sun: ["sun", "morning", "daylight", "summer", "sunrise", "सूरज", "सुबह", "धूप", "गर्मी"],
  flower: ["flower", "bloom", "garden", "rose", "beauty", "फूल", "बाग़", "गुलाब", "सुंदर"],
  car: ["car", "drive", "vehicle", "transport", "road trip", "कार", "गाड़ी", "ड्राइव"],
  bus: ["bus", "commute", "public transport", "बस", "सवारी"],
  train: ["train", "railway", "station", "ट्रेन", "रेल", "स्टेशन"],
  plane: ["plane", "flight", "fly", "air", "airport", "travel", "हवाई", "उड़ान", "जहाज़", "यात्रा"],
  bike: ["bike", "cycle", "bicycle", "ride", "साइकिल", "बाइक"],
  road: ["road", "path", "way", "route", "street", "सड़क", "रास्ता", "दिशा"],
  bridge: ["bridge", "connect", "link", "join", "relation", "पुल", "जोड़", "रिश्ता"],
  cup: ["tea", "coffee", "chai", "cup", "break", "refresh", "mug", "चाय", "कॉफ़ी", "कप", "मुग़"],
  pizza: ["pizza", "junk", "fast food", "cheat", "जंक", "पिज़्ज़ा"],
  apple: ["apple", "fruit", "healthy", "diet", "vitamin", "सेब", "फल", "सेहत", "विटामिन"],
  cake: ["cake", "birthday", "party", "anniversary", "केक", "जन्मदिन", "पार्टी"],
  candy: ["candy", "sweet", "sugar", "chocolate", "dessert", "मिठाई", "चॉकलेट", "शक्कर"],
  pill: ["medicine", "pill", "cure", "sick", "ill", "fever", "दवा", "बीमार", "बुख़ार"],
  doctor: ["doctor", "hospital", "clinic", "checkup", "nurse", "डॉक्टर", "अस्पताल", "इलाज"],
  tooth: ["tooth", "teeth", "dental", "brush", "दांत", "मुस्कान"],
  eye: ["eye", "vision", "observe", "stare", "आंख", "नज़र", "देख"],
  ear: ["ear", "listen", "hear", "sound", "noise", "कान", "सुन", "आवाज़"],
  hand: ["hand", "help", "support", "share", "high five", "हाथ", "मदद", "सहयोग"],
  muscle: ["muscle", "strong", "strength", "gym", "power", "fitness", "मज़बूत", "ताक़त", "जिम", "मसल"],
  weight: ["weight", "dumbbell", "workout", "exercise", "lift", "वज़न", "कसरत", "व्यायाम"],
  yoga: ["yoga", "meditate", "meditation", "calm", "breathe", "peace", "योग", "ध्यान", "शांति", "सांस"],
  shoe: ["run", "running", "jog", "sprint", "shoe", "दौड़", "जूता", "भाग"],
  flag: ["flag", "finish", "country", "nation", "independence", "झंडा", "देश", "आज़ादी"],
  map: ["map", "navigate", "explore", "location", "नक्शा", "जगह"],
  anchor: ["anchor", "steady", "stable", "grounded", "लंगर", "स्थिर"],
  boat: ["boat", "sail", "sea", "ocean", "river", "नाव", "समुद्र", "नदी"],
  fish: ["fish", "swim", "मछली", "तैर"],
  bird: ["bird", "freedom", "chirp", "sky", "चिड़िया", "पंछी", "आज़ाद"],
  cat: ["cat", "pet", "cute", "बिल्ली", "पालतू"],
  dog: ["dog", "loyal", "faithful", "कुत्ता", "वफ़ादार"],
  butterfly: ["butterfly", "transform", "metamorphosis", "तितली", "बदलाव"],
  bee: ["bee", "busy", "diligent", "hive", "मधुमक्खी", "व्यस्त", "मेहनत"],
  egg: ["egg", "breakfast", "protein", "अंडा", "नाश्ता"],
  seed: ["seed", "sow", "small start", "बीज", "शुरुआत", "बोना"],
  sprout: ["sprout", "early", "progress", "अंकुर", "बढ़ना", "विकास"],
  leaf: ["leaf", "green", "environment", "पत्ता", "प्रकृति", "हरा"],
  rainbow: ["rainbow", "hope", "colorful", "इंद्रधनुष", "उम्मीद", "रंग"],
  storm: ["storm", "crisis", "chaos", "hard time", "तूफ़ान", "संकट", "मुसीबत"],
  snow: ["snow", "winter", "cold", "freeze", "बर्फ़", "सर्दी", "ठंड"],
  umbrella: ["umbrella", "prepare", "safety", "छाता", "बचाव", "तैयार"],
  chair: ["chair", "sit", "seat", "कुर्सी", "बैठ"],
  table: ["table", "desk", "workspace", "organize", "मेज़", "डेस्क", "व्यवस्थित"],
  door: ["door", "opportunity", "chance", "close", "दरवाज़ा", "मौक़ा", "अवसर"],
  window: ["window", "view", "outside", "fresh air", "खिड़की", "नज़ारा", "हवा"],
  ladder: ["ladder", "step up", "climb", "level up", "promote", "सीढ़ी", "ऊपर", "तरक्की"],
  tool: ["tool", "fix", "repair", "build", "create", "मरम्मत", "ठीक", "बनाना", "औज़ार"],
  bulb: ["bulb", "light", "lamp", "bright", "dark", "glow", "बल्ब", "रोशनी", "उजाला"],
  plug: ["plug", "charge", "electric", "energy connect", "प्लग", "बिजली", "चार्ज"],
  robot: ["robot", "ai", "automation", "machine", "future tech", "रोबोट", "मशीन", "AI"],
  gear: ["gear", "system", "process", "mechanism", "workflow", "गियर", "सिस्टम", "प्रक्रिया"],
  magnet: ["magnet", "attract", "pull", "charm", "चुंबक", "खिंचाव", "आकर्षण"],
  atom: ["atom", "science", "physics", "research", "nuclear", "विज्ञान", "रिसर्च", "परमाणु"],
  dna: ["dna", "gene", "biology", "heredity", "blood", "जीन", "DNA", "ख़ून"],
  telescope: ["telescope", "stars", "space", "galaxy", "दूरबीन", "तारे", "अंतरिक्ष"],
  camera: ["camera", "photo", "capture", "picture", "कैमरा", "तस्वीर", "याद"],
  music: ["music", "song", "melody", "tune", "rhythm", "संगीत", "गाना", "धुन"],
  guitar: ["guitar", "instrument", "band", "strings", "गिटार", "बाजा"],
  mic: ["mic", "microphone", "speak", "stage", "podcast", "speech", "माइक", "बोल", "भाषण"],
  headphone: ["headphone", "audio", "private listen", "हेडफ़ोन"],
  tv: ["tv", "television", "show", "serial", "टीवी", "धारावाहिक"],
  bank: ["bank", "loan", "account", "interest", "deposit", "बैंक", "खाता", "क़र्ज़", "जमा"],
};
const POSE_WORDS = {
  walk: ["go", "come", "walk", "journey", "move", "travel", "start", "begin", "run", "leave", "follow", "चल", "जा", "शुरू", "यात्रा", "दौड़"],
  wave: ["hello", "welcome", "hi", "friend", "thanks", "thank", "goodbye", "नमस्ते", "धन्यवाद", "मित्र", "शुभ"],
  point: ["you", "your", "this", "that", "why", "how", "what", "who", "question", "look", "see", "watch", "notice", "आप", "तुम", "क्यों", "क्या", "कैसे", "देखो", "यह", "वह"],
  think: ["think", "wonder", "imagine", "guess", "maybe", "believe", "consider", "idea", "why", "सोच", "विचार", "शायद", "कल्पना"],
  celebrate: ["great", "awesome", "amazing", "best", "success", "win", "happy", "enjoy", "celebrate", "finally", "बढ़िया", "शानदार", "खुश", "जीत", "कामयाब"],
  jump: ["jump", "excited", "wow", "surprise", "sudden", "big", "change", "boost", "ऊछल", "हैरान", "चौंक", "बड़ा"],
  carry: ["carry", "bring", "hold", "heavy", "load", "burden", "many", "lot", "ढो", "भारी", "बोझ", "बहुत"],
  hold: ["have", "keep", "get", "take", "give", "रख", "पकड़", "देना", "लेना", "संभाल"],
};

function wordBankHit(words, bank) {
  const lower = words.map(w => w.toLowerCase());
  for (const key of Object.keys(bank)) {
    if (lower.some(w => bank[key].some(k => w.includes(k) || k.includes(w)))) return key;
  }
  return null;
}

export function choosePose(words, seed) {
  const hit = wordBankHit(words, POSE_WORDS);
  if (hit) return hit;
  const fallback = ["stand", "point", "think", "celebrate", "wave", "jump", "carry", "hold"];
  return fallback[seed % fallback.length];
}

export function chooseProps(words, seed, count = 1) {
  const picks = [];
  const hit = wordBankHit(words, PROP_WORDS);
  if (hit) picks.push(hit);
  const spares = ["star", "idea", "trophy", "target", "brain", "coins", "rocket", "medal", "book", "chart", "time", "calendar", "bulb", "flag", "globe", "candy"];
  while (picks.length < count) picks.push(spares[(seed + picks.length) % spares.length]);
  return picks.slice(0, count);
}
