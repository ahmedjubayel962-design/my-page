// Audio handling
const audio = document.getElementById("mysong");

function startCelebration() {
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");
    
    // Play music
    audio.play().catch(error => {
        console.log("Audio play failed, user interaction needed.");
    });

    // Start Fireworks
    loop();
}

function goToCake() {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
    // Stop fireworks to save resource (optional)
    cancelAnimationFrame(animationFrame);
}

function blowCandle() {
    const flame = document.getElementById("flame");
    const msg = document.getElementById("cake-msg");
    const card = document.getElementById("birthdayCard");

    if (!flame.classList.contains("hidden-flame")) {
        flame.classList.add("hidden-flame");
        msg.innerText = "YAY! Happy Birthday! 🎉";
        
        // Show the secret card
        setTimeout(() => {
            card.classList.remove("hidden");
        }, 500);
    }
}

/* --- FIREWORKS CODE --- */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let cw = window.innerWidth;
let ch = window.innerHeight;
canvas.width = cw;
canvas.height = ch;

let particles = [];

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
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.02;
    }
}

function createFirework(x, y) {
    const colors = ['#ff0040', '#ff00ff', '#00ffff', '#ffff00', '#00ff00'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle(x, y, color));
    }
}

let animationFrame;

function loop() {
    animationFrame = requestAnimationFrame(loop);
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    ctx.fillRect(0, 0, cw, ch);

    particles.forEach((particle, index) => {
        if (particle.alpha > 0) {
            particle.draw();
            particle.update();
        } else {
            particles.splice(index, 1);
        }
    });

    // Random fireworks
    if (Math.random() < 0.05) {
        createFirework(Math.random() * cw, Math.random() * ch);
    }
}

window.addEventListener('resize', () => {
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = cw;
    canvas.height = ch;
});