// Calculator Logic
let currentInput = '0';
let previousInput = '';
let operation = null;

const currOpDisplay = document.getElementById('curr-op');
const prevOpDisplay = document.getElementById('prev-op');

function updateDisplay() {
    currOpDisplay.innerText = currentInput;
    prevOpDisplay.innerText = previousInput + (operation || '');
}

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOp(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '0';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    if (currentInput === '') currentInput = '0';
    updateDisplay();
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(curr)) return;

    switch (operation) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '×': result = prev * curr; break;
        case '÷':
            if (curr === 0) {
                alert("Cannot divide by zero");
                clearDisplay();
                return;
            }
            result = prev / curr;
            break;
        case '%': result = prev % curr; break;
        default: return;
    }

    currentInput = result.toString();
    operation = null;
    previousInput = '';
    updateDisplay();
}

// Switch to Snake Game
window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const calculator = document.getElementById('calculator');
        const gameContainer = document.getElementById('game-container');

        if (!calculator.classList.contains('hidden')) {
            switchToGame();
        }
    }
});

function switchToGame() {
    const calculator = document.getElementById('calculator');
    const gameContainer = document.getElementById('game-container');

    calculator.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    initSnakeGame();
}

// Snake Game Logic
const GRID_SIZE = 4;
const CELL_COUNT = GRID_SIZE * GRID_SIZE;
let snake = [];
let food = 0;
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let gameInterval = null;
let score = 0;

function initSnakeGame() {
    const gridElement = document.getElementById('game-grid');
    gridElement.innerHTML = '';
    for (let i = 0; i < CELL_COUNT; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        gridElement.appendChild(cell);
    }

    resetGameState();
    // Small delay to prevent accidental key presses from the transition
    setTimeout(() => {
        gameInterval = setInterval(gameLoop, 400);
    }, 500);
}

function resetGameState() {
    clearInterval(gameInterval);
    snake = [1, 0]; // Start at top left moving right
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    updateScore();
    spawnFood();
    draw();
    document.getElementById('game-over').classList.add('hidden');
}

function spawnFood() {
    let available = [];
    for (let i = 0; i < CELL_COUNT; i++) {
        if (!snake.includes(i)) available.push(i);
    }
    if (available.length === 0) return; // Win?
    food = available[Math.floor(Math.random() * available.length)];
}

function gameLoop() {
    direction = nextDirection;
    const head = snake[0];
    const headX = head % GRID_SIZE;
    const headY = Math.floor(head / GRID_SIZE);

    const newX = headX + direction.x;
    const newY = headY + direction.y;

    // Check Wall Collision
    if (newX < 0 || newX >= GRID_SIZE || newY < 0 || newY >= GRID_SIZE) {
        gameOver();
        return;
    }

    const newHead = newY * GRID_SIZE + newX;

    // Check Self Collision
    if (snake.includes(newHead)) {
        gameOver();
        return;
    }

    snake.unshift(newHead);

    // Check Food
    if (newHead === food) {
        score++;
        updateScore();
        if (snake.length === CELL_COUNT) {
            victory();
        } else {
            spawnFood();
        }
    } else {
        snake.pop();
    }

    draw();
}

function draw() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(c => c.className = 'cell');

    snake.forEach((pos, index) => {
        cells[pos].classList.add('snake');
        if (index === 0) cells[pos].classList.add('snake-head');
    });

    cells[food].classList.add('food');
}

function updateScore() {
    document.getElementById('score').innerText = score;
}

function gameOver() {
    clearInterval(gameInterval);
    document.getElementById('game-over').classList.remove('hidden');
}

function victory() {
    clearInterval(gameInterval);
    alert('Victory! You filled the 4x4 grid!');
    document.getElementById('game-over').classList.remove('hidden');
}

function restartGame() {
    resetGameState();
    gameInterval = setInterval(gameLoop, 400);
}

function backToCalc() {
    clearInterval(gameInterval);
    document.getElementById('calculator').classList.remove('hidden');
    document.getElementById('game-container').classList.add('hidden');
}

// Input Handling for Snake
window.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            if (direction.y !== 1) nextDirection = { x: 0, y: -1 };
            break;
        case 'ArrowDown':
            if (direction.y !== -1) nextDirection = { x: 0, y: 1 };
            break;
        case 'ArrowLeft':
            if (direction.x !== 1) nextDirection = { x: -1, y: 0 };
            break;
        case 'ArrowRight':
            if (direction.x !== -1) nextDirection = { x: 1, y: 0 };
            break;
    }
});
