// ========== ТАЙМЕР ==========
function updateCountdown() {
  const target = new Date(2026, 3, 4, 10, 0, 0); // 4 апреля 2026, 10:00
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById('days').innerText = '00';
    document.getElementById('hours').innerText = '00';
    document.getElementById('minutes').innerText = '00';
    document.getElementById('seconds').innerText = '00';
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (86400000)) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').innerText = days.toString().padStart(2,'0');
  document.getElementById('hours').innerText = hours.toString().padStart(2,'0');
  document.getElementById('minutes').innerText = minutes.toString().padStart(2,'0');
  document.getElementById('seconds').innerText = seconds.toString().padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ========== БЕСШОВНОЕ ВИДЕО (кроссфейд) ==========
const v1 = document.querySelector('.video-bg-1');
const v2 = document.querySelector('.video-bg-2');

if (v1 && v2) {
  let activeVideo = v1;
  let inactiveVideo = v2;

  v1.removeAttribute('loop');
  v2.removeAttribute('loop');

  v1.play();

  function checkLoop(e) {
    const vid = e.target;
    if (vid.duration - vid.currentTime < 0.8) {
      inactiveVideo.currentTime = 0;
      inactiveVideo.play();
      inactiveVideo.style.opacity = 1;
      activeVideo.style.opacity = 0;

      const temp = activeVideo;
      activeVideo = inactiveVideo;
      inactiveVideo = temp;
    }
  }

  v1.addEventListener('timeupdate', checkLoop);
  v2.addEventListener('timeupdate', checkLoop);
}

// ========== СЛЕД МЫШИ ==========
const canvas = document.getElementById('cursorCanvas');
const ctx = canvas.getContext('2d');
let width = window.innerWidth, height = window.innerHeight;
let particles = [];
let lastSpawn = 0;
const words = ['it', 'куб', 'cube', 'new', 'новые', 'люди', 'ит', 'код'];
const colors = ['#00BFA5', '#33CCB5', '#66D9C6', '#99E6D8'];

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function spawnParticle(x, y) {
  const word = words[Math.floor(Math.random() * words.length)];
  const fontSize = Math.floor(Math.random() * 20) + 14;
  const color = colors[Math.floor(Math.random() * colors.length)];
  const yOffset = (Math.random() - 0.5) * 30;
  const xOffset = (Math.random() - 0.5) * 20;
  const rotation = (Math.random() - 0.5) * 50;
  particles.push({
    x: x + xOffset, y: y + yOffset, word, size: fontSize, color,
    life: 1.0, decay: 0.012 + Math.random() * 0.01,
    driftX: (Math.random() - 0.5) * 0.4, driftY: -0.3 + Math.random() * 0.6, rotation
  });
}
function updateParticles() {
  for (let i = particles.length-1; i >= 0; i--) {
    const p = particles[i];
    p.life -= p.decay;
    if (p.life <= 0) particles.splice(i,1);
    else { p.x += p.driftX; p.y += p.driftY; }
  }
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  for (let p of particles) {
    ctx.save();
    ctx.font = `${p.size}px 'Inter', monospace`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = `rgba(0,191,165,0.6)`;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.life * 0.8;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillText(p.word, 0, 0);
    ctx.restore();
  }
}
function animateTrail() { updateParticles(); drawParticles(); requestAnimationFrame(animateTrail); }
animateTrail();
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSpawn > 55) { spawnParticle(e.clientX, e.clientY); lastSpawn = now; }
});

// ========== ПЛАВАЮЩИЕ СИМВОЛЫ ==========
const floatCanvas = document.getElementById('techFloatersCanvas');
const floatCtx = floatCanvas.getContext('2d');
let floaters = [], floatWidth, floatHeight;
const icons = ['{ }', '[]', '()', '</>', '⚙️', '💡', '💻', '⌨️', '🤖', '✨'];
function resizeFloat() {
  floatWidth = window.innerWidth; floatHeight = window.innerHeight;
  floatCanvas.width = floatWidth; floatCanvas.height = floatHeight;
}
window.addEventListener('resize', resizeFloat);
resizeFloat();
class Floater {
  constructor() {
    this.x = Math.random() * floatWidth; this.y = Math.random() * floatHeight;
    this.size = Math.random() * 18 + 12; this.symbol = icons[Math.floor(Math.random() * icons.length)];
    this.opacity = Math.random() * 0.4 + 0.1; this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = Math.random() * 0.5 + 0.2; this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 1.2; this.life = 1.0;
    this.decay = 0.0008 + Math.random() * 0.0008;
  }
  update() {
    this.x += this.speedX; this.y += this.speedY; this.rotation += this.rotationSpeed;
    this.life -= this.decay;
    if (this.y > floatHeight + this.size || this.life <= 0 || this.x < -this.size || this.x > floatWidth + this.size) this.reset();
  }
  reset() {
    this.x = Math.random() * floatWidth; this.y = -this.size; this.size = Math.random() * 18 + 12;
    this.symbol = icons[Math.floor(Math.random() * icons.length)]; this.opacity = Math.random() * 0.4 + 0.1;
    this.speedX = (Math.random() - 0.5) * 0.3; this.speedY = Math.random() * 0.5 + 0.2;
    this.rotation = Math.random() * 360; this.rotationSpeed = (Math.random() - 0.5) * 1.2;
    this.life = 1.0; this.decay = 0.0008 + Math.random() * 0.0008;
  }
  draw() {
    floatCtx.save();
    floatCtx.font = `${this.size}px "Segoe UI Emoji", "Inter", monospace`;
    floatCtx.shadowBlur = 5; floatCtx.shadowColor = `rgba(0,191,165,0.4)`;
    floatCtx.fillStyle = `rgba(0, 191, 165, ${this.opacity * this.life})`;
    floatCtx.translate(this.x, this.y); floatCtx.rotate(this.rotation * Math.PI / 180);
    floatCtx.fillText(this.symbol, 0, 0); floatCtx.restore();
  }
}
for (let i = 0; i < 15; i++) floaters.push(new Floater());
function animateFloaters() {
  floatCtx.clearRect(0, 0, floatWidth, floatHeight);
  for (let f of floaters) { f.update(); f.draw(); }
  requestAnimationFrame(animateFloaters);
}
animateFloaters();

// ========== АНИМАЦИЯ ПОЯВЛЕНИЯ ==========
const hiddenElements = document.querySelectorAll('.hidden, .animate-on-scroll');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('show'); observer.unobserve(entry.target); } });
}, { threshold: 0.2 });
hiddenElements.forEach(el => observer.observe(el));

// ========== ПЛАВНАЯ ПРОКРУТКА ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === "#" || href === "") return;
    const target = document.querySelector(href);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ========== МОДАЛЬНЫЕ ОКНА (кейсы, партнёры, положение) ==========
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) { modal.style.display = 'flex'; setTimeout(() => modal.classList.add('show'), 10); document.body.style.overflow = 'hidden'; }
}
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) { modal.classList.remove('show'); setTimeout(() => { modal.style.display = 'none'; document.body.style.overflow = 'auto'; }, 300); }
}
window.onclick = (event) => { if (event.target.classList.contains('modal')) closeModal(event.target.id); };
