const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const restartBtn = document.getElementById('restartBtn');
const gameOverDiv = document.getElementById('gameOver');
const finalScoreElement = document.getElementById('finalScore');

// 游戏状态
let gameRunning = false;
let gamePaused = false;
let score = 0;
let lives = 3;
let animationId;

// 游戏对象
let player;
let enemies = [];
let bullets = [];
let enemyBullets = [];
let particles = [];

// 按键状态
const keys = {};

// 坦克类
class Tank {
    constructor(x, y, width, height, color, speed = 2) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.speed = speed;
        this.direction = 'up';
        this.lastShot = 0;
        this.shootCooldown = 500;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // 绘制炮管
        ctx.fillStyle = this.color;
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        ctx.fillRect(centerX - 3, this.y - 10, 6, 15); // 上
        ctx.fillRect(centerX - 3, this.y + this.height - 5, 6, 15); // 下
        ctx.fillRect(this.x - 10, centerY - 3, 15, 6); // 左
        ctx.fillRect(this.x + this.width - 5, centerY - 3, 15, 6); // 右
    }

    move(direction) {
        this.direction = direction;
        const oldX = this.x;
        const oldY = this.y;

        switch(direction) {
            case 'up':
                this.y = Math.max(0, this.y - this.speed);
                break;
            case 'down':
                this.y = Math.min(canvas.height - this.height, this.y + this.speed);
                break;
            case 'left':
                this.x = Math.max(0, this.x - this.speed);
                break;
            case 'right':
                this.x = Math.min(canvas.width - this.width, this.x + this.speed);
                break;
        }

        // 边界检查
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > canvas.width) this.x = canvas.width - this.width;
        if (this.y < 0) this.y = 0;
        if (this.y + this.height > canvas.height) this.y = canvas.height - this.height;
    }

    canShoot() {
        return Date.now() - this.lastShot > this.shootCooldown;
    }

    shoot() {
        if (!this.canShoot()) return;

        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        let bulletX = centerX;
        let bulletY = centerY;
        let bulletDirection = this.direction;

        switch(this.direction) {
            case 'up':
                bulletY = this.y - 5;
                break;
            case 'down':
                bulletY = this.y + this.height + 5;
                break;
            case 'left':
                bulletX = this.x - 5;
                break;
            case 'right':
                bulletX = this.x + this.width + 5;
                break;
        }

        bullets.push(new Bullet(bulletX, bulletY, bulletDirection, true));
        this.lastShot = Date.now();
    }
}

// 敌人坦克类
class EnemyTank extends Tank {
    constructor(x, y) {
        super(x, y, 30, 30, '#ff4444', 1);
        this.shootCooldown = 2000;
        this.moveDirection = ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)];
        this.lastMoveChange = 0;
        this.moveChangeInterval = 1000;
    }

    update() {
        // 随机改变方向
        if (Date.now() - this.lastMoveChange > this.moveChangeInterval) {
            this.moveDirection = ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)];
            this.lastMoveChange = Date.now();
        }

        this.move(this.moveDirection);

        // 随机射击
        if (Math.random() < 0.01 && this.canShoot()) {
            this.shoot();
            // 敌人射击到敌人子弹列表
            const centerX = this.x + this.width / 2;
            const centerY = this.y + this.height / 2;
            let bulletX = centerX;
            let bulletY = centerY;

            switch(this.direction) {
                case 'up':
                    bulletY = this.y - 5;
                    break;
                case 'down':
                    bulletY = this.y + this.height + 5;
                    break;
                case 'left':
                    bulletX = this.x - 5;
                    break;
                case 'right':
                    bulletX = this.x + this.width + 5;
                    break;
            }

            enemyBullets.push(new Bullet(bulletX, bulletY, this.direction, false));
        }
    }

    draw() {
        super.draw();
        // 绘制眼睛
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(this.x + 5, this.y + 5, 5, 5);
        ctx.fillRect(this.x + 20, this.y + 5, 5, 5);
    }
}

// 子弹类
class Bullet {
    constructor(x, y, direction, isPlayerBullet = true) {
        this.x = x;
        this.y = y;
        this.direction = direction;
        this.speed = 5;
        this.width = 4;
        this.height = 8;
        this.isPlayerBullet = isPlayerBullet;
        this.active = true;
    }

    update() {
        switch(this.direction) {
            case 'up':
                this.y -= this.speed;
                break;
            case 'down':
                this.y += this.speed;
                break;
            case 'left':
                this.x -= this.speed;
                break;
            case 'right':
                this.x += this.speed;
                break;
        }

        // 检查是否超出边界
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.active = false;
        }
    }

    draw() {
        ctx.fillStyle = this.isPlayerBullet ? '#00ff00' : '#ffff00';
        ctx.fillRect(this.x - this.width/2, this.y - this.height/2, this.width, this.height);
    }
}

// 粒子效果类
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = (Math.random() - 0.5) * 4;
        this.color = color;
        this.life = 30;
        this.maxLife = 30;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
    }

    draw() {
        const alpha = this.life / this.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 3, 3);
        ctx.globalAlpha = 1;
    }
}

// 创建爆炸效果
function createExplosion(x, y, color = '#ff4444') {
    for (let i = 0; i < 15; i++) {
        particles.push(new Particle(x, y, color));
    }
}

// 碰撞检测
function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// 初始化游戏
function initGame() {
    player = new Tank(canvas.width / 2 - 15, canvas.height - 50, 30, 30, '#00ff00', 3);
    enemies = [];
    bullets = [];
    enemyBullets = [];
    particles = [];
    score = 0;
    lives = 3;
    updateUI();

    // 创建初始敌人
    for (let i = 0; i < 5; i++) {
        enemies.push(new EnemyTank(
            Math.random() * (canvas.width - 30),
            Math.random() * 200
        ));
    }
}

// 更新UI
function updateUI() {
    scoreElement.textContent = score;
    livesElement.textContent = lives;
}

// 游戏循环
function gameLoop() {
    if (!gameRunning || gamePaused) return;

    // 清空画布
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 更新和绘制玩家
    if (player) {
        if (keys['ArrowUp']) player.move('up');
        if (keys['ArrowDown']) player.move('down');
        if (keys['ArrowLeft']) player.move('left');
        if (keys['ArrowRight']) player.move('right');
        if (keys[' ']) player.shoot();

        player.draw();
    }

    // 更新和绘制敌人
    enemies.forEach((enemy, index) => {
        enemy.update();
        enemy.draw();

        // 检查敌人与玩家碰撞
        if (player && checkCollision(enemy, player)) {
            createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2);
            enemies.splice(index, 1);
            lives--;
            updateUI();

            if (lives <= 0) {
                gameOver();
            }
        }
    });

    // 更新和绘制玩家子弹
    bullets.forEach((bullet, index) => {
        bullet.update();
        bullet.draw();

        // 检查子弹与敌人碰撞
        enemies.forEach((enemy, enemyIndex) => {
            if (bullet.active && checkCollision(bullet, enemy)) {
                bullet.active = false;
                createExplosion(enemy.x + enemy.width/2, enemy.y + enemy.height/2);
                enemies.splice(enemyIndex, 1);
                bullets.splice(index, 1);
                score += 100;
                updateUI();

                // 添加新敌人
                if (Math.random() < 0.02) {
                    enemies.push(new EnemyTank(
                        Math.random() * (canvas.width - 30),
                        Math.random() * 200
                    ));
                }
            }
        });

        if (!bullet.active) {
            bullets.splice(index, 1);
        }
    });

    // 更新和绘制敌人子弹
    enemyBullets.forEach((bullet, index) => {
        bullet.update();
        bullet.draw();

        // 检查子弹与玩家碰撞
        if (player && bullet.active && checkCollision(bullet, player)) {
            bullet.active = false;
            createExplosion(player.x + player.width/2, player.y + player.height/2, '#00ff00');
            enemyBullets.splice(index, 1);
            lives--;
            updateUI();

            if (lives <= 0) {
                gameOver();
            }
        }

        if (!bullet.active) {
            enemyBullets.splice(index, 1);
        }
    });

    // 更新和绘制粒子
    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }
    });

    animationId = requestAnimationFrame(gameLoop);
}

// 游戏结束
function gameOver() {
    gameRunning = false;
    finalScoreElement.textContent = score;
    gameOverDiv.style.display = 'block';
    cancelAnimationFrame(animationId);
}

// 开始游戏
function startGame() {
    if (gameRunning) return;

    gameRunning = true;
    gamePaused = false;
    gameOverDiv.style.display = 'none';
    initGame();
    gameLoop();
}

// 暂停游戏
function pauseGame() {
    gamePaused = !gamePaused;
    if (!gamePaused && gameRunning) {
        gameLoop();
    }
}

// 重新开始游戏
function restartGame() {
    gameRunning = false;
    gamePaused = false;
    gameOverDiv.style.display = 'none';
    startGame();
}

// 事件监听
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
restartBtn.addEventListener('click', restartGame);

// 键盘事件
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    // 防止空格键滚动页面
    if (e.key === ' ') {
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// 初始化
initGame();