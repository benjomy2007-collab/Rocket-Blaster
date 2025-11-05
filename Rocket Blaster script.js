const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let rocket = {
  x: canvas.width / 2 - 15,
  y: canvas.height - 60,
  width: 30,
  height: 50,
  speed: 5
};

let bullets = [];
let enemies = [];

// Create enemies
for (let i = 0; i < 5; i++) {
  enemies.push({ x: i * 100 + 50, y: 30, width: 40, height: 40 });
}

// Controls
let leftPressed = false;
let rightPressed = false;

document.addEventListener('keydown', (e) => {
  if(e.key === 'ArrowLeft') leftPressed = true;
  if(e.key === 'ArrowRight') rightPressed = true;
  if(e.key === ' ') shoot();
});

document.addEventListener('keyup', (e) => {
  if(e.key === 'ArrowLeft') leftPressed = false;
  if(e.key === 'ArrowRight') rightPressed = false;
});

// Shoot bullets
function shoot() {
  bullets.push({ x: rocket.x + rocket.width/2 - 2.5, y: rocket.y, width: 5, height: 10 });
}

// Update game objects
function update() {
  // Move rocket
  if(leftPressed && rocket.x > 0) rocket.x -= rocket.speed;
  if(rightPressed && rocket.x + rocket.width < canvas.width) rocket.x += rocket.speed;

  // Move bullets
  bullets.forEach((b, i) => {
    b.y -= 7;
    // Remove bullet if off screen
    if(b.y + b.height < 0) bullets.splice(i, 1);
  });

  // Check collisions
  bullets.forEach((b, bi) => {
    enemies.forEach((e, ei) => {
      if(b.x < e.x + e.width && b.x + b.width > e.x &&
         b.y < e.y + e.height && b.y + b.height > e.y) {
        bullets.splice(bi, 1);
        enemies.splice(ei, 1);
      }
    });
  });
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw rocket
  ctx.fillStyle = 'red';
  ctx.fillRect(rocket.x, rocket.y, rocket.width, rocket.height);

  // Draw bullets
  ctx.fillStyle = 'yellow';
  bullets.forEach(b => ctx.fillRect(b.x, b.y, b.width, b.height));

  // Draw enemies
  ctx.fillStyle = 'green';
  enemies.forEach(e => ctx.fillRect(e.x, e.y, e.width, e.height));
}

// Game loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
