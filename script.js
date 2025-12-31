/* BUTTON + MUSIC */
const btn = document.getElementById('openBtn');
const text = document.getElementById('text');
const music = document.getElementById('music');

btn.addEventListener('click', () => {
    text.classList.add('show');

    music.volume = 0;
    music.play();

    let volume = 0;
    const fadeIn = setInterval(() => {
        if (volume < 0.6) {
            volume += 0.05;
            music.volume = volume;
        } else {
            clearInterval(fadeIn);
        }
    }, 200);

    btn.style.display = 'none';
});

/* SNOW EFFECT */
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

const flakes = [];

for (let i = 0; i < 140; i++) {
    flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 3 + 1,
        d: Math.random() + 1
    });
}

let angle = 0;

function drawSnow() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'white';
    ctx.beginPath();

    for (let f of flakes) {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    }

    ctx.fill();
    moveSnow();
}

function moveSnow() {
    angle += 0.01;
    for (let f of flakes) {
        f.y += Math.pow(f.d, 2) + 0.5;
        f.x += Math.sin(angle) * 0.5;

        if (f.y > h) {
            f.y = -5;
            f.x = Math.random() * w;
        }
    }
}

setInterval(drawSnow, 25);

window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
});
