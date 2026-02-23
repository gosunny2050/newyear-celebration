// 烟花效果
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
            x: (Math.random() - 0.5) * 8,
            y: (Math.random() - 0.5) * 8
        };
        this.alpha = 1;
        this.friction = 0.96;
        this.gravity = 0.04;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.velocity.y += this.gravity;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.01;
    }
}

function createFirework(x, y) {
    const colors = ['#ff0000', '#ffd700', '#00ff00', '#00ffff', '#ff00ff', '#ff6b6b', '#ffd700'];
    for (let i = 0; i < 50; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(x, y, color));
    }
}

function animateFireworks() {
    requestAnimationFrame(animateFireworks);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
        if (particle.alpha > 0) {
            particle.update();
            particle.draw();
        } else {
            particles.splice(index, 1);
        }
    });
}
animateFireworks();

// 自动烟花
setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;
    createFirework(x, y);
}, 800);

// 倒计时功能
function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const nextYear = new Date(`January 1, ${currentYear + 1} 00:00:00`);
    const diff = nextYear - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// 庆祝按钮
function celebrate() {
    // 创建多个烟花
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.4;
            createFirework(x, y);
        }, i * 200);
    }

    // 添加文字效果
    const blessings = ['新年快乐!', '恭喜发财!', '万事如意!', '马年大吉!'];
    const blessing = blessings[Math.floor(Math.random() * blessings.length)];
    
    const text = document.createElement('div');
    text.textContent = blessing;
    text.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 4rem;
        color: #ffd700;
        text-shadow: 0 0 20px rgba(255, 215, 0, 1);
        z-index: 100;
        animation: popup 1s ease-out forwards;
        pointer-events: none;
    `;
    
    document.body.appendChild(text);
    
    setTimeout(() => text.remove(), 1000);
}

// 添加 popup 动画
const style = document.createElement('style');
style.textContent = `
    @keyframes popup {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;
document.head.appendChild(style);

// 音乐控制（可选）
let musicPlaying = false;
function toggleMusic() {
    const icon = document.getElementById('music-icon');
    musicPlaying = !musicPlaying;
    icon.textContent = musicPlaying ? '🔊' : '🔇';
    
    // 这里可以添加实际的音乐播放逻辑
    // 由于浏览器自动播放策略，需要用户交互后才能播放
    if (musicPlaying) {
        console.log('音乐播放（需要添加音频文件）');
    }
}

// 点击页面任意位置放烟花
document.addEventListener('click', (e) => {
    if (!e.target.classList.contains('celebrate-btn') && 
        !e.target.classList.contains('music-control')) {
        createFirework(e.clientX, e.clientY);
    }
});

// 初始化：创建一些烟花
setTimeout(() => {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.3;
            createFirework(x, y);
        }, i * 300);
    }
}, 500);
