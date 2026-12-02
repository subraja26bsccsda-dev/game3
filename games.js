// ==========================================
// TORQUE TOWER - Phase 1: Core Setup & Loop
// ==========================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game Configuration & Logical Resolution (4:3 Standard)
const CONFIG = {
    WIDTH: 800,
    HEIGHT: 600,
    BG_COLOR: '#1e2229',
    GRID_COLOR: '#282d37',
    ACCENT_COLOR: '#f39c12'
};

// Game State Tracker
const gameState = {
    lastTime: 0,
    deltaTime: 0,
    fps: 0,
    elapsedTime: 0
};

/**
 * Initialize game settings and verify canvas context
 */
function init() {
    if (!ctx) {
        console.error('Failed to initialize 2D canvas context.');
        return;
    }

    canvas.width = CONFIG.WIDTH;
    canvas.height = CONFIG.HEIGHT;

    // Start the main loop
    requestAnimationFrame(gameLoop);
}

/**
 * Update game logic and physics state
 * @param {number} dt - Delta time in seconds since last frame
 */
function update(dt) {
    gameState.elapsedTime += dt;
}

/**
 * Render visual elements to the canvas
 */
function render() {
    // 1. Clear Canvas
    ctx.fillStyle = CONFIG.BG_COLOR;
    ctx.fillRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);

    // 2. Draw Subtle Blueprint Grid (Visual baseline for structural tower building)
    drawGrid(40);

    // 3. Draw Placeholder Title & Status HUD
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TORQUE TOWER', CONFIG.WIDTH / 2, CONFIG.HEIGHT / 2 - 15);

    ctx.fillStyle = CONFIG.ACCENT_COLOR;
    ctx.font = '14px monospace';
    ctx.fillText(
        `SYSTEM READY | RES: ${CONFIG.WIDTH}x${CONFIG.HEIGHT} | FPS: ${gameState.fps}`,
        CONFIG.WIDTH / 2,
        CONFIG.HEIGHT / 2 + 18
    );
}

/**
 * Helper to draw background reference grid
 * @param {number} cellSize - Pixel size of each grid square
 */
function drawGrid(cellSize) {
    ctx.strokeStyle = CONFIG.GRID_COLOR;
    ctx.lineWidth = 1;

    ctx.beginPath();
    for (let x = 0; x <= CONFIG.WIDTH; x += cellSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CONFIG.HEIGHT);
    }
    for (let y = 0; y <= CONFIG.HEIGHT; y += cellSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(CONFIG.WIDTH, y);
    }
    ctx.stroke();
}

/**
 * Main RequestAnimationFrame Loop
 * @param {number} timestamp - Current time in milliseconds
 */
function gameLoop(timestamp) {
    // Calculate delta time in seconds
    if (!gameState.lastTime) gameState.lastTime = timestamp;
    gameState.deltaTime = (timestamp - gameState.lastTime) / 1000;
    gameState.lastTime = timestamp;

    // Prevent huge delta spikes if tab loses focus
    if (gameState.deltaTime > 0.1) {
        gameState.deltaTime = 0.1;
    }

    // Calculate current FPS
    gameState.fps = gameState.deltaTime > 0 ? Math.round(1 / gameState.deltaTime) : 60;

    // Execute frame cycle
    update(gameState.deltaTime);
    render();

    // Queue next frame
    requestAnimationFrame(gameLoop);
}

// Boot the game once DOM is fully loaded
window.addEventListener('DOMContentLoaded', init);