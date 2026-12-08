// البطاطساية الراوية: ملف الشخصية الثابت (محتاج معاه potato.png بمقاس 713x1069)
// غيّر المكان والتعبير من برّه، ومتغيرش الأرقام اللي جوه عشان الشكل يفضل ثابت.
const INK = '#17100c', TAU = Math.PI * 2;
const cl = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const back = (x) => { x = cl(x) - 1; return 1 + x * x * (2.7 * x + 1.7); };
const lerp = (a, b, k) => a + (b - a) * k;
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

const arm = (g, s, c, h, dir, point) => {
  g.save(); g.shadowColor = '#ffe6b8'; g.shadowBlur = 12;
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 34;
  g.beginPath(); g.moveTo(...s); g.quadraticCurveTo(...c, ...h); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(...h, 36, 0, TAU); g.fill();
  const base = Math.atan2(h[1] - c[1], h[0] - c[0]);
  g.lineWidth = 28;
  (point ? [0] : [-0.8, 0, 0.8]).forEach((d) => {
    const L = point ? 110 : 78;
    g.beginPath(); g.moveTo(...h);
    g.lineTo(h[0] + L * Math.cos(base + d * dir), h[1] + L * Math.sin(base + d * dir)); g.stroke();
  });
  g.restore();
};

const face = (g, {look = [0, 0], open = 0, blink = false, wide = 0, brow = 0, smirk = 0}) => {
  g.fillStyle = INK; g.strokeStyle = INK; g.lineCap = 'round';
  for (const [x, y] of [[200, 284], [399, 278]]) {
    g.beginPath();
    g.ellipse(x + look[0], y + look[1], 27 + wide * 9, blink ? 5 : 29 + wide * 11, 0, 0, TAU); g.fill();
    if (!blink) { g.fillStyle = '#f7e6c4'; g.beginPath(); g.arc(x + look[0] + 8, y + look[1] - 10, 7, 0, TAU); g.fill(); g.fillStyle = INK; }
  }
  if (brow) {
    g.lineWidth = 18; g.beginPath();
    g.moveTo(155, 222); g.lineTo(245, 222);
    g.moveTo(355, 205 - 30 * brow); g.quadraticCurveTo(400, 165 - 40 * brow, 448, 200 - 30 * brow); g.stroke();
  }
  if (open > 0.05) {
    g.save(); g.translate(322, 438); g.rotate(-0.09);
    const h = 18 + open * 72, w = 112 - open * 25;
    g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(0, -h * 0.35, w, 0); g.quadraticCurveTo(0, h * 1.7, -w, 0);
    g.fill(); g.lineWidth = 12; g.stroke(); g.save(); g.clip(); g.fillStyle = '#a8462f'; g.beginPath(); g.ellipse(0, h * 0.9, w * 0.55, h * 0.4, 0, 0, TAU); g.fill(); g.restore();
    g.restore();
  } else {
    g.lineWidth = 24; g.beginPath(); g.moveTo(212, 448);
    g.quadraticCurveTo(325, 450 + 25 * smirk, 442, 420 - 22 * smirk); g.stroke();
  }
};

const body = (g, img, x, y, h, rot, squash, draw) => {
  const s = h / 1069;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * (1 + squash), s * (1 - squash));
  g.translate(-356, -534);
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 40; g.drawImage(img, 0, 0); g.shadowBlur = 0; g.shadowColor = 'transparent';
  draw(); g.restore();
};

// g: canvas 2D context, img: potato.png
// x, y: مركز الشخصية | h: الطول | rot: الميل
// mouth: فتحة البق 0..1 | look: [x, y] اتجاه العين | wide: اندهاش 0..1
// brow: رفعة الحاجب 0..1 | smirk: ابتسامة خبيثة 0..1 | blink: true / false
// leftHand, rightHand: مكان الإيد بإحداثيات الصورة
export const drawCharacter = (g, img, {
  x, y, h = 600, rot = 0, mouth = 0, look = [0, 0], wide = 0, brow = 0,
  smirk = 0, blink = false, leftHand = [40, 760], rightHand = [690, 790],
}) => {
  body(g, img, x, y, h, rot, -mouth * 0.025, () => {
    arm(g, [40, 560], [-90, 640], leftHand, 1);
    arm(g, [668, 560], [860, 600], rightHand, -1);
    face(g, {look, open: mouth, blink, wide, brow, smirk});
  });
};
