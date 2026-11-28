// Hand-drawn Canvas charts: line, bar and donut. No libraries.
function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext("2d"); ctx.scale(dpr, dpr);
  return { ctx, w, h };
}
const COLORS = ["#b4232a", "#14507a", "#c98a12", "#2e7d4f", "#6a4fa3", "#0f766e"];

export function lineChart(canvas, labels, series, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 46, r: 12, t: 14, b: 26 };
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all), max = Math.max(...all);
  if (opts.min !== undefined) min = opts.min;
  const span = (max - min) || 1; max += span * 0.12; min -= span * 0.05;
  const X = (i) => pad.l + (i * (w - pad.l - pad.r)) / (labels.length - 1);
  const Y = (v) => pad.t + ((max - v) * (h - pad.t - pad.b)) / (max - min);
  ctx.strokeStyle = "#d8dee6"; ctx.fillStyle = "#5b6b7d"; ctx.font = "11px sans-serif";
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4, y = Y(v);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText(v.toFixed(opts.decimals ?? 0), 4, y + 4);
  }
  labels.forEach((lb, i) => ctx.fillText(String(lb), X(i) - 12, h - 6));
  series.forEach((s, si) => {
    ctx.strokeStyle = COLORS[si % COLORS.length]; ctx.lineWidth = 2.4; ctx.beginPath();
    s.values.forEach((v, i) => (i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))));
    ctx.stroke();
    ctx.fillStyle = COLORS[si % COLORS.length];
    s.values.forEach((v, i) => { ctx.beginPath(); ctx.arc(X(i), Y(v), 3.2, 0, 7); ctx.fill(); });
  });
}

export function barChart(canvas, labels, values, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 46, r: 10, t: 14, b: 26 };
  const max = (Math.max(...values) * 1.15) || 1;
  const bw = (w - pad.l - pad.r) / values.length;
  ctx.strokeStyle = "#d8dee6"; ctx.fillStyle = "#5b6b7d"; ctx.font = "11px sans-serif";
  for (let g = 0; g <= 4; g++) {
    const v = (max * g) / 4, y = pad.t + (h - pad.t - pad.b) * (1 - g / 4);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText(v.toFixed(opts.decimals ?? 0), 4, y + 4);
  }
  values.forEach((v, i) => {
    const bh = ((h - pad.t - pad.b) * v) / max;
    ctx.fillStyle = opts.color || COLORS[1];
    ctx.fillRect(pad.l + i * bw + 6, h - pad.b - bh, bw - 12, bh);
    ctx.fillStyle = "#22303f";
    ctx.fillText(String(v), pad.l + i * bw + 8, h - pad.b - bh - 5);
    ctx.fillStyle = "#5b6b7d"; ctx.fillText(String(labels[i]), pad.l + i * bw + 6, h - 6);
  });
}

export function donutChart(canvas, parts) {
  const { ctx, w, h } = setup(canvas);
  const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 12;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let ang = -Math.PI / 2;
  parts.forEach((p, i) => {
    const sweep = (p.value / total) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, ang, ang + sweep); ctx.closePath();
    ctx.fillStyle = COLORS[i % COLORS.length]; ctx.fill();
    ang += sweep;
  });
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.58, 0, 7); ctx.fillStyle = "#ffffff"; ctx.fill();
  ctx.fillStyle = "#22303f"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("100%", cx, cy + 5); ctx.textAlign = "left";
}
