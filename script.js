// ─── DEVICE DETECTION ───────────────────────────────────────────────────────
const isMobile = window.matchMedia('(max-width: 480px)').matches;
const isTablet = window.matchMedia('(max-width: 900px)').matches;
const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

// Adjust spawn rates & counts based on device
const emojiInterval = isMobile ? 2500 : isTablet ? 1800 : 1200;
const petalInterval = isMobile ? 2000 : isTablet ? 1400 : 900;
const heartInterval = isMobile ? 3000 : isTablet ? 2200 : 1500;
const initialEmojis = isMobile ? 3 : isTablet ? 5 : 8;
const initialPetals = isMobile ? 4 : isTablet ? 7 : 10;
const initialHearts = isMobile ? 2 : isTablet ? 4 : 6;
const sparkleCount = isMobile ? 20 : isTablet ? 40 : 60;

// ─── MUSIC PLAYER — 1 song, 1 button ────────────────────────────────────────
const audioEl = document.getElementById('audioEl');
const btnPlay = document.getElementById('btnPlay');
const progressFill = document.getElementById('progressFill');
const playerProgress = document.getElementById('playerProgress');

// Play / Pause
btnPlay.addEventListener('click', () => {
    if (audioEl.paused) {
        audioEl.play().catch(() => { });
    } else {
        audioEl.pause();
    }
});

// Update button icon
audioEl.addEventListener('play', () => {
    btnPlay.textContent = '⏸';
    btnPlay.classList.add('playing');
});
audioEl.addEventListener('pause', () => {
    btnPlay.textContent = '▶';
    btnPlay.classList.remove('playing');
});

// Progress bar
audioEl.addEventListener('timeupdate', () => {
    if (!audioEl.duration) return;
    progressFill.style.width = ((audioEl.currentTime / audioEl.duration) * 100) + '%';
});

// Seek by clicking progress bar
playerProgress.addEventListener('click', (e) => {
    if (!audioEl.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audioEl.currentTime = ((e.clientX - rect.left) / rect.width) * audioEl.duration;
});


const floatEmojis = ['💕', '🌸', '✨', '💖', '🌹', '💗', '🌷', '⭐', '💝', '🌺'];

function spawnEmoji() {
    const container = document.getElementById('floatingDecor');
    const el = document.createElement('div');
    el.classList.add('float-emoji');
    el.textContent = floatEmojis[Math.floor(Math.random() * floatEmojis.length)];

    const size = 1.2 + Math.random() * 1.2;          // 1.2–2.4rem
    const duration = 8 + Math.random() * 10;          // 8–18s
    const delay = Math.random() * 4;                  // 0–4s
    const left = Math.random() * 100;                 // 0–100%

    el.style.cssText = `
    left: ${left}%;
    bottom: -5%;
    font-size: ${size}rem;
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  `;

    container.appendChild(el);

    // Remove after animation ends
    setTimeout(() => el.remove(), (duration + delay) * 1000);
}

setInterval(spawnEmoji, emojiInterval);
for (let i = 0; i < initialEmojis; i++) spawnEmoji();


// ─── 2. FLOATING CSS PETALS ─────────────────────────────────────────────────
function spawnPetal() {
    const container = document.getElementById('floatingDecor');
    const el = document.createElement('div');
    el.classList.add('petal');

    const duration = 10 + Math.random() * 8;
    const delay = Math.random() * 5;
    const left = Math.random() * 100;
    const scale = 0.6 + Math.random() * 1.2;

    el.style.cssText = `
    left: ${left}%;
    top: -20px;
    transform: scale(${scale});
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  `;

    container.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay) * 1000);
}

setInterval(spawnPetal, petalInterval);
for (let i = 0; i < initialPetals; i++) spawnPetal();


// ─── 3. FLOATING CSS HEARTS ─────────────────────────────────────────────────
function spawnHeart() {
    const container = document.getElementById('floatingDecor');
    const el = document.createElement('div');
    el.classList.add('float-heart');

    const duration = 9 + Math.random() * 9;
    const delay = Math.random() * 6;
    const left = Math.random() * 100;
    const scale = 0.5 + Math.random() * 1.2;
    const colors = ['#c9706a', '#e8a598', '#f2b5b0', '#d4708a'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    el.style.cssText = `
    left: ${left}%;
    bottom: -30px;
    width: ${14 * scale}px;
    height: ${14 * scale}px;
    background: ${color};
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  `;
    // Pseudo-elements inherit background from parent so color applies automatically.

    container.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay) * 1000);
}

setInterval(spawnHeart, heartInterval);
for (let i = 0; i < initialHearts; i++) spawnHeart();


// ─── 4. CANVAS SPARKLES ─────────────────────────────────────────────────────
const canvas = document.getElementById('floatCanvas');
const ctx = canvas.getContext('2d');

let W, H;
const sparkles = [];

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Sparkle {
    constructor() { this.reset(); }

    reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.size = 1 + Math.random() * 2.5;
        this.alpha = 0;
        this.fadeIn = true;
        this.speed = 0.008 + Math.random() * 0.012;
        this.color = ['#c9706a', '#e8a598', '#f2d4c8', '#fdf6ec'][Math.floor(Math.random() * 4)];
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 6;

        // Draw a 4-pointed star
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const angle = (i / 4) * Math.PI * 2;
            const angle2 = ((i + 0.5) / 4) * Math.PI * 2;
            const outer = this.size;
            const inner = this.size * 0.35;
            if (i === 0) ctx.moveTo(Math.cos(angle) * outer + this.x, Math.sin(angle) * outer + this.y);
            else ctx.lineTo(Math.cos(angle) * outer + this.x, Math.sin(angle) * outer + this.y);
            ctx.lineTo(Math.cos(angle2) * inner + this.x, Math.sin(angle2) * inner + this.y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    update() {
        if (this.fadeIn) {
            this.alpha += this.speed;
            if (this.alpha >= 0.8) this.fadeIn = false;
        } else {
            this.alpha -= this.speed;
            if (this.alpha <= 0) this.reset();
        }
        this.draw();
    }
}

for (let i = 0; i < sparkleCount; i++) {
    const s = new Sparkle();
    s.alpha = Math.random() * 0.8; // randomize start
    sparkles.push(s);
}

function animateCanvas() {
    ctx.clearRect(0, 0, W, H);
    sparkles.forEach(s => s.update());
    requestAnimationFrame(animateCanvas);
}

animateCanvas();


// ─── 5. CURSOR TRAIL (desktop/mouse only) ────────────────────────────────────
if (!isTouch) {
    const trailEmojis = ['💕', '✨', '🌸', '💖'];
    let lastTrail = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrail < 120) return;   // throttle
        lastTrail = now;

        const el = document.createElement('div');
        el.textContent = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
        el.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    font-size: ${0.8 + Math.random() * 0.6}rem;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    animation: trailFade 0.8s ease forwards;
  `;

        document.body.appendChild(el);
        setTimeout(() => el.remove(), 800);
    });

    // Inject trail keyframe dynamically
    const trailStyle = document.createElement('style');
    trailStyle.textContent = `
  @keyframes trailFade {
    0%   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -120%) scale(0.4); }
  }
`;
    document.head.appendChild(trailStyle);
} // end !isTouch


// ─── 6. SCROLL REVEAL ───────────────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));