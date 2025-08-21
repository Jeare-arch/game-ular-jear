const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('startButton');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let isGameOver = true;

// Inisialisasi game
function init() {
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    score = 0;
    isGameOver = false;
    updateScore();
    placeFood();
    if (gameLoop) clearInterval(gameLoop); // Hentikan loop lama jika ada
    gameLoop = setInterval(update, 100);
}

// Menempatkan makanan di posisi acak
function placeFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

// Menggambar semua elemen
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Menggambar ular
    ctx.fillStyle = '#27ae60';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });

    // Menggambar makanan
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

// Memperbarui logika game
function update() {
    if (isGameOver) return;

    // Membuat kepala baru
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Memeriksa tabrakan dengan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        updateScore();
        placeFood();
    } else {
        snake.pop(); // Menghapus ekor
    }

    // Memeriksa tabrakan dengan tembok atau badan sendiri
    if (checkCollision()) {
        isGameOver = true;
        alert('Game Over! Skor Anda: ' + score);
    }

    draw();
}

// Memeriksa tabrakan
function checkCollision() {
    // Tabrakan dengan tembok
    const hitWall = snake[0].x < 0 || snake[0].x >= canvas.width / gridSize || snake[0].y < 0 || snake[0].y >= canvas.height / gridSize;

    // Tabrakan dengan badan sendiri
    const hitSelf = snake.slice(1).some(segment => segment.x === snake[0].x && segment.y === snake[0].y);

    return hitWall || hitSelf;
}

// Mengendalikan pergerakan dengan tombol keyboard
document.addEventListener('keydown', e => {
    const key = e.key;
    if (key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
    if (key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
    if (key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
    if (key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
});

// Memperbarui tampilan skor
function updateScore() {
    scoreDisplay.textContent = `Skor: ${score}`;
}

// Tombol mulai ulang
startButton.addEventListener('click', init);

// Mulai game saat halaman dimuat
init();