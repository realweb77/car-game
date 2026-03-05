const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreBoard = document.getElementById("score-board");

canvas.width = window.innerWidth > 450 ? 450 : window.innerWidth;
canvas.height = window.innerHeight;

let score = 0;
let gameRunning = true;
let speed = 6;
let frames = 0;
let enemies = [];

const player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 160,
    w: 50,
    h: 90,
    color: "#00d2ff"
};

function drawCar(x, y, w, h, color, isPlayer) {
    ctx.fillStyle = color;
    ctx.fillRect(x + 5, y + 10, w - 10, h - 20);
    
    ctx.fillStyle = "#000";
    ctx.fillRect(x, y + 15, 8, 15);
    ctx.fillRect(x + w - 8, y + 15, 8, 15);
    ctx.fillRect(x, y + h - 30, 8, 15);
    ctx.fillRect(x + w - 8, y + h - 30, 8, 15);

    ctx.fillStyle = "rgba(255,255,255,0.7)";
    if(isPlayer) {
        ctx.fillRect(x + 10, y + 15, w - 20, 15);
    } else {
        ctx.fillRect(x + 10, y + h - 30, w - 20, 15);
    }
}

function moveLeft() {
    if (player.x > 10) player.x -= 40;
}

function moveRight() {
    if (player.x < canvas.width - player.w - 10) player.x += 40;
}

document.getElementById("leftBtn").addEventListener("touchstart", (e) => { e.preventDefault(); moveLeft(); });
document.getElementById("rightBtn").addEventListener("touchstart", (e) => { e.preventDefault(); moveRight(); });
document.getElementById("leftBtn").addEventListener("mousedown", moveLeft);
document.getElementById("rightBtn").addEventListener("mousedown", moveRight);

window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") moveLeft();
    if (e.key === "ArrowRight") moveRight();
});

function createEnemy() {
    const w = 50;
    const x = Math.random() * (canvas.width - w - 20) + 10;
    enemies.push({ x, y: -100, w, h: 90, color: "#ff0055" });
}

function update() {
    if (!gameRunning) return;

    frames++;
    if (frames % 40 === 0) {
        createEnemy();
        score++;
        scoreBoard.innerText = score;
        if (score % 8 === 0) speed += 0.4;
    }

    enemies.forEach((enemy, index) => {
        enemy.y += speed;

        if (
            player.x < enemy.x + enemy.w &&
            player.x + player.w > enemy.x &&
            player.y < enemy.y + enemy.h &&
            player.y + player.h > enemy.y
        ) {
            gameRunning = false;
            alert("GAME OVER! Score: " + score);
            location.reload();
        }

        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
        }
    });
}

function draw() {
    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#444";
    ctx.fillRect(10, 0, 5, canvas.height);
    ctx.fillRect(canvas.width - 15, 0, 5, canvas.height);

    ctx.fillStyle = "#fff";
    for (let i = -50; i < canvas.height; i += 60) {
        ctx.fillRect(canvas.width / 2 - 2, i + (frames * speed % 60), 4, 30);
    }

    drawCar(player.x, player.y, player.w, player.h, player.color, true);

    enemies.forEach(enemy => {
        drawCar(enemy.x, enemy.y, enemy.w, enemy.h, enemy.color, false);
    });
}

function loop() {
    update();
    draw();
    if (gameRunning) requestAnimationFrame(loop);
}

loop();