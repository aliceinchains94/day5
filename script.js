// start
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let w, h;            
let bgStars = [];    
let dust = [];       

function resize() {
  const dpr = window.devicePixelRatio || 1;   
  w = window.innerWidth;
  h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  makeBackground();
  makeDust();
}
window.addEventListener("resize", resize);

// ---
function makeBackground() {
  bgStars = [];
  for (let i = 0; i < 150; i++) {
    bgStars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.3,
      speed: Math.random() * 0.03 + 0.01,
      phase: Math.random() * 6.28
    });
  }
}

function drawBackground(t) {
  for (const s of bgStars) {
    const a = 0.4 + 0.6 * Math.abs(Math.sin(t * s.speed + s.phase));
    ctx.fillStyle = "rgba(255,255,255," + a + ")";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// --
function galaxy() {
  return { x: w * 0.5, y: h * 0.62, rx: Math.min(w * 0.45, h * 0.7), ry: Math.min(w * 0.45, h * 0.7) * 0.28 };
}

function makeDust() {
  dust = [];
  for (let i = 0; i < 450; i++) {
    dust.push({
      angle: Math.random() * Math.PI * 2,
      dist: Math.sqrt(Math.random()),          
      speed: 0.0004 + Math.random() * 0.0008,  
      size: Math.random() * 1.6 + 0.4,
      color: Math.random() < 0.45 ? "rgba(190,100,60,0.55)" : "rgba(190,215,255,0.75)"
    });
  }
}

function drawGalaxy(t) {
  const g = galaxy();
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.scale(1, g.ry / g.rx);      

  // l
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, g.rx);
  glow.addColorStop(0, "rgba(255,240,220,0.9)");
  glow.addColorStop(0.25, "rgba(170,190,230,0.5)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, g.rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ok
  for (const d of dust) {
    d.angle += d.speed;
    const x = g.x + Math.cos(d.angle) * d.dist * g.rx * 0.9;
    const y = g.y + Math.sin(d.angle) * d.dist * g.ry * 0.9;
    ctx.fillStyle = d.color;
    ctx.beginPath();
    ctx.arc(x, y, d.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// 
// hi
const bigStars = [
  { x: 0.20, y: 0.26, color: "180,215,255", size: 9 },
  { x: 0.42, y: 0.19, color: "200,225,255", size: 12 },
  { x: 0.34, y: 0.37, color: "190,220,255", size: 12 },
  { x: 0.77, y: 0.37, color: "255,170,90",  size: 14 }
];

function drawBigStar(x, y, color, size, t) {
  const pulse = 1 + 0.08 * Math.sin(t * 0.05 + x);
  const s = size * pulse * (w < 600 ? 0.8 : 1);

  
  const grad = ctx.createRadialGradient(x, y, 0, x, y, s * 3);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.2, "rgba(" + color + ",0.8)");
  grad.addColorStop(1, "rgba(" + color + ",0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, s * 3, 0, Math.PI * 2);
  ctx.fill();

  
  ctx.strokeStyle = "rgba(" + color + ",0.6)";
  ctx.lineWidth = 1;
  const len = s * 12;
  ctx.beginPath();
  ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
  ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
  ctx.stroke();
}

const path = [
  { x: 0.20, y: 0.26 },
  { x: 0.34, y: 0.37 },
  { x: 0.42, y: 0.19 },
  { x: 0.77, y: 0.37 },
  { x: 0.50, y: 0.62 },   
  { x: 0.34, y: 0.37 }
];
let progress = 0;      
let fade = 1;          

function drawConnections() {
  ctx.strokeStyle = "rgba(150,200,255," + fade * 0.7 + ")";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(path[0].x * w, path[0].y * h);
  const full = Math.floor(progress);
  for (let i = 1; i <= full && i < path.length; i++) {
    ctx.lineTo(path[i].x * w, path[i].y * h);
  }
 
  if (full < path.length - 1) {
    const a = path[full], b = path[full + 1], p = progress - full;
    ctx.lineTo((a.x + (b.x - a.x) * p) * w, (a.y + (b.y - a.y) * p) * h);
  }
  ctx.stroke();

 
  if (progress < path.length - 1) {
    progress += 0.006;            
  } else {
    fade -= 0.005;                
    if (fade <= 0) { progress = 0; fade = 1; }
  }
}


// calloway
function miniStar(x, y, r, t) {
  const a = 0.6 + 0.4 * Math.sin(t * 0.06 + x * 0.5);
  ctx.fillStyle = "rgba(255,255,255," + a + ")";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}


function starRing(cx, cy, rx, ry, count, color, t) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= count; i++) {
    const ang = (i / count) * Math.PI * 2;
    const x = cx + Math.cos(ang) * rx;
    const y = cy + Math.sin(ang) * ry;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2;
    miniStar(cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry, 1.8, t);
  }
}


function lashes(cx, cy, ry, rx, amount, direction, length, t) {
  ctx.strokeStyle = "rgba(180,210,255,0.6)";
  ctx.lineWidth = 1;
  for (let i = 0; i < amount; i++) {
    const offset = (i / (amount - 1) - 0.5) * rx * 1.2;   // spread along the eye
    const startY = cy + direction * ry * Math.sqrt(1 - (offset / rx) ** 2);
    const endX = cx + offset * 1.3;
    const endY = startY + direction * length;
    ctx.beginPath();
    ctx.moveTo(cx + offset, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    miniStar(endX, endY, 1.8, t);
  }
}

function drawEyes(t) {
  const u = Math.min(w, h) * 0.055;   
  const cy = 2.4 * u;

 
  const lx = w - 3.6 * u;
  starRing(lx, cy, 0.75 * u, 1.05 * u, 16, "rgba(255,230,120,0.6)", t);
  starRing(lx, cy, 0.12 * u, 0.12 * u, 5, "rgba(255,255,255,0.6)", t);
  lashes(lx, cy, 1.05 * u, 0.75 * u, 3, -1, 0.5 * u, t);

  
  const rx = w - 1.5 * u;
  starRing(rx, cy, 0.75 * u, 1.05 * u, 16, "rgba(255,230,120,0.6)", t);
  starRing(rx, cy, 0.38 * u, 0.38 * u, 10, "rgba(80,220,170,0.7)", t);
  starRing(rx, cy, 0.1 * u, 0.1 * u, 5, "rgba(255,255,255,0.6)", t);
  lashes(rx, cy, 1.05 * u, 0.75 * u, 2, 1, 0.45 * u, t);
}

// loop
function animate(t) {
  t = t / 16;                       
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);         

  drawBackground(t);
  drawGalaxy(t);
  for (const s of bigStars) drawBigStar(s.x * w, s.y * h, s.color, s.size, t);
  drawConnections();
  drawEyes(t);

  requestAnimationFrame(animate);
}

resize();
requestAnimationFrame(animate);