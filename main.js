// ==========================================================
// F1 ANIMATION, STATIC CAR CURSOR, AUDIO & TELEMETRY
// ==========================================================

// 1. STATIC F1 CAR CURSOR WITH SMOKE PARTICLES
const cursor = document.getElementById('f1-cursor');
let lastX = 0;
let lastY = 0;

window.addEventListener('mousemove', (e) => {
  const x = e.clientX;
  const y = e.clientY;

  if (cursor) {
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
  }

  const deltaX = x - lastX;
  const deltaY = y - lastY;
  if (Math.hypot(deltaX, deltaY) > 5) {
    createSmokeParticle(x, y);
  }

  lastX = x;
  lastY = y;
});

function createSmokeParticle(x, y) {
  const particle = document.createElement('div');
  particle.className = 'smoke-particle';
  
  const size = Math.random() * 8 + 6;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  
  particle.style.left = `${x + (Math.random() - 0.5) * 8}px`;
  particle.style.top = `${y + 10}px`;
  
  document.body.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 600);
}

// 2. BROWSER TAB TITLE CAR ANIMATION
const trackLength = 12;
let carPosition = 0;
const titleText = "NGUYEN NGOC MINH | PORTFOLIO";

setInterval(() => {
  let track = Array(trackLength).fill("—");
  track[carPosition] = "🏎️💨";
  document.title = `${track.join("")} ${titleText}`;
  carPosition = (carPosition + 1) % trackLength;
}, 350);

// 3. CANVAS F1 CAR TRACK ANIMATION
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = 60;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let carX = -120;
const carSpeed = 7;

function drawTrackKerb() {
  const kerbY = canvas.height - 4;
  const stripeWidth = 18;
  const offset = (carX * 1.5) % (stripeWidth * 2);

  for (let x = -stripeWidth * 2; x < canvas.width + stripeWidth * 2; x += stripeWidth) {
    const isRed = Math.floor((x + offset) / stripeWidth) % 2 === 0;
    ctx.fillStyle = isRed ? '#ff1801' : '#ffffff';
    ctx.fillRect(x, kerbY, stripeWidth, 4);
  }
}

function drawF1Car() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawTrackKerb();

  const y = 18;

  // Thân xe
  ctx.fillStyle = '#ff1801';
  ctx.fillRect(carX - 10, y + 2, 8, 12);

  ctx.beginPath();
  ctx.moveTo(carX - 2, y + 16);
  ctx.lineTo(carX + 30, y + 8);
  ctx.lineTo(carX + 65, y + 18);
  ctx.lineTo(carX - 5, y + 18);
  ctx.closePath();
  ctx.fill();

  // Bánh xe
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(carX + 8, y + 20, 7, 0, Math.PI * 2);
  ctx.arc(carX + 55, y + 20, 6, 0, Math.PI * 2);
  ctx.fill();

  carX += carSpeed;
  if (carX > canvas.width + 100) carX = -120;

  requestAnimationFrame(drawF1Car);
}
drawF1Car();

// 4. UPDATE HUD SECTOR ON SCROLL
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
    hudSector.textContent = currentSector <= 5 ? `SECTOR ${currentSector}` : `FINISH LINE 🏁`;
  }
});

// 5. AUDIO FEEDBACK (HOVER & CLICK)
function playHoverSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const audio = new AudioCtx();
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.type = 'sine';
  const now = audio.currentTime;

  osc.frequency.setValueAtTime(1000, now);
  osc.frequency.exponentialRampToValueAtTime(1400, now + 0.03);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

  osc.connect(gain);
  gain.connect(audio.destination);

  osc.start(now);
  osc.stop(now + 0.03);
}

document.querySelectorAll('.card, .project-card-clean, .gallery-item, .btn').forEach(el => {
  el.addEventListener('mouseenter', playHoverSound);
});