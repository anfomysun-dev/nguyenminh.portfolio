// ==========================================================
// F1 ANIMATION, TAB TITLE RACER & AUDIO TELEMETRY
// ==========================================================

// 1. BROWSER TAB TITLE CAR ANIMATION
const trackLength = 15;
let carPosition = 0;
const titleText = "NGUYỄN NGỌC MINH | F1 PORTFOLIO";

setInterval(() => {
  let track = Array(trackLength).fill("—");
  track[carPosition] = "🏎️💨";
  document.title = `${track.join("")} ${titleText}`;
  carPosition = (carPosition + 1) % trackLength;
}, 300);

// 2. CANVAS F1 CAR ANIMATION ON HEADER
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = 65;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let carX = -140;
const carSpeed = 7.5;
let wheelAngle = 0;
let flagOffset = 0;
const particles = [];

// Spark Particles Effect
function createSpark(x, y) {
  if (Math.random() < 0.5) {
    particles.push({
      x: x,
      y: y,
      vx: -(Math.random() * 4 + 2),
      vy: (Math.random() - 0.5) * 2,
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.3 ? '#fff200' : '#e10600',
      life: 1.0
    });
  }
}

// Background Chequered Flag Pattern
function drawChequeredFlagBg() {
  const squareSize = 10;
  flagOffset = (flagOffset + 1) % (squareSize * 2);

  ctx.save();
  ctx.globalAlpha = 0.06;

  for (let x = -squareSize * 2; x < canvas.width + squareSize * 2; x += squareSize) {
    for (let y = 0; y < 20; y += squareSize) {
      const isBlack = (Math.floor((x + flagOffset) / squareSize) + Math.floor(y / squareSize)) % 2 === 0;
      ctx.fillStyle = isBlack ? '#ffffff' : '#000000';
      ctx.fillRect(x, y + 5, squareSize, squareSize);
    }
  }
  ctx.restore();
}

// Track Kerb Rendering
function drawTrackKerb() {
  const kerbY = canvas.height - 6;
  const stripeWidth = 20;
  const offset = (carX * 1.5) % (stripeWidth * 2);

  ctx.fillStyle = '#15151e';
  ctx.fillRect(0, kerbY - 4, canvas.width, 4);

  for (let x = -stripeWidth * 2; x < canvas.width + stripeWidth * 2; x += stripeWidth) {
    const isRed = Math.floor((x + offset) / stripeWidth) % 2 === 0;
    ctx.fillStyle = isRed ? '#e10600' : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x, kerbY + 6);
    ctx.lineTo(x + 8, kerbY);
    ctx.lineTo(x + stripeWidth + 8, kerbY);
    ctx.lineTo(x + stripeWidth, kerbY + 6);
    ctx.closePath();
    ctx.fill();
  }
}

// Wheel Rendering
function drawWheel(cx, cy, radius, angle) {
  ctx.save();
  ctx.translate(cx, cy);

  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#e10600';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 1.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.rotate(angle);
  ctx.strokeStyle = '#777';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-radius + 3, 0);
    ctx.lineTo(radius - 3, 0);
    ctx.stroke();
    ctx.rotate(Math.PI / 4);
  }

  ctx.restore();
}

// Animation Loop
function drawF1Car() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawChequeredFlagBg();
  drawTrackKerb();

  const y = 20;

  createSpark(carX + 5, y + 28);
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.05;

    if (p.life <= 0) particles.splice(i, 1);
    else {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.fillRect(p.x, p.y, p.size, p.size);
      ctx.globalAlpha = 1.0;
    }
  }

  // F1 Car Body
  ctx.fillStyle = '#e10600';
  ctx.fillRect(carX - 15, y + 2, 10, 14);

  ctx.beginPath();
  ctx.moveTo(carX - 5, y + 18);
  ctx.lineTo(carX + 35, y + 10);
  ctx.lineTo(carX + 70, y + 20);
  ctx.lineTo(carX + 80, y + 25);
  ctx.lineTo(carX - 10, y + 25);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff200';
  ctx.fillRect(carX + 18, y + 14, 15, 2.5);

  ctx.fillStyle = '#0a0a0f';
  ctx.fillRect(carX + 20, y + 6, 12, 6);
  ctx.fillStyle = '#fff200';
  ctx.beginPath();
  ctx.arc(carX + 26, y + 9, 3, 0, Math.PI * 2);
  ctx.fill();

  wheelAngle += 0.3;
  drawWheel(carX + 8, y + 24, 8, wheelAngle);
  drawWheel(carX + 60, y + 24, 7, wheelAngle);

  carX += carSpeed;
  if (carX > canvas.width + 120) carX = -130;

  requestAnimationFrame(drawF1Car);
}
drawF1Car();

// 3. UPDATE HUD SECTOR ON SCROLL
const sections = document.querySelectorAll('.world-section');
const hudSector = document.getElementById('hud-sector');

window.addEventListener('scroll', () => {
  let currentSector = 1;
  sections.forEach((sec, idx) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= 100) {
      currentSector = idx + 1;
    }
  });

  if (hudSector) {
    if (currentSector <= 5) {
      hudSector.textContent = `SECTOR ${currentSector}`;
    } else {
      hudSector.textContent = `FINISH LINE 🏁`;
    }
  }
});

// 4. HOVER TELEMETRY BEEP SOUND
function playHoverSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const audio = new AudioCtx();
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = 'sine';
  const now = audio.currentTime;

  osc.frequency.setValueAtTime(1200, now);
  osc.frequency.exponentialRampToValueAtTime(1600, now + 0.03);

  gain.gain.setValueAtTime(0.015, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

  osc.connect(gain);
  gain.connect(audio.destination);

  osc.start(now);
  osc.stop(now + 0.03);
}

document.querySelectorAll('.card, .project-text-card, .gallery-item, .btn').forEach(el => {
  el.addEventListener('mouseenter', playHoverSound);
});

// 5. CLICK ENGINE REV SOUND
function playEngineSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const audio = new AudioCtx();
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = 'sawtooth';
  const now = audio.currentTime;

  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(900, now + 0.12);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.35);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.12);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

  osc.connect(gain);
  gain.connect(audio.destination);

  osc.start(now);
  osc.stop(now + 0.35);
}

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', playEngineSound);
});