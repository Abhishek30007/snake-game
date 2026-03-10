// 1. Select Elements
const play_box = document.querySelector('.play_box');
const score_of_game = document.querySelector('.score');
const start_btn = document.querySelector('.snake_start');

// 2. Game Variables
const grid = 20; 
let snake = [{ x: 100, y: 100 }]; // Array of segments
let food = { x: 0, y: 0 };
let dx = 0; // Horizontal velocity
let dy = 0; // Vertical velocity
let score = 0;
let gameInterval = null;

// 3. Generate Random Food
function generateFood() {
    // Calculate random position aligned with the 20px grid
    food.x = Math.floor(Math.random() * (play_box.clientWidth / grid)) * grid;
    food.y = Math.floor(Math.random() * (play_box.clientHeight / grid)) * grid;

    // Remove old food if it exists
    const oldFood = document.querySelector('.food');
    if (oldFood) oldFood.remove();

    // Create food div
    const foodDiv = document.createElement('div');
    foodDiv.classList.add('food');
    foodDiv.style.left = food.x + 'px';
    foodDiv.style.top = food.y + 'px';
    play_box.appendChild(foodDiv);
}

// 4. Render the Snake
function renderSnake() {
    // Remove all old segments
    document.querySelectorAll('.snake-segment').forEach(el => el.remove());

    // Create a div for every coordinate in the snake array
    snake.forEach((part, index) => {
        const segment = document.createElement('div');
        segment.classList.add('snake-segment');
        segment.style.left = part.x + 'px';
        segment.style.top = part.y + 'px';
        
        // Optional: Make the head a different color
        if (index === 0) segment.style.backgroundColor = '#d63c34'; 
        
        play_box.appendChild(segment);
    });
}

// 5. The Main Movement Logic
function moveSnake() {
    // Create new head based on current direction
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Check for Food Collision
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        score_of_game.innerText = `Score: ${score}`;
        generateFood(); // Automatically generate new food
        // We do NOT pop the tail here, so the array grows
    } else {
        // Normal movement: Remove the tail
        snake.pop();
    }

    // Add the new head to the front of the array
    snake.unshift(head);

    // Boundary Check: Reset if snake hits the wall
    if (head.x < 0 || head.x >= play_box.clientWidth || head.y < 0 || head.y >= play_box.clientHeight) {
        gameOver();
        return;
    }

    renderSnake();
}

// 6. Game Controls
function gameOver() {
    clearInterval(gameInterval);
    alert(`Game Over! Your Score: ${score}`);
    dx = 0; dy = 0;
}

start_btn.addEventListener('click', () => {
    // Reset everything for a new game
    snake = [{ x: 100, y: 100 }];
    score = 0;
    score_of_game.innerText = `Score: 0`;
    dx = grid; // Start moving right automatically
    dy = 0;

    generateFood(); // Automatically generate first food
    
    clearInterval(gameInterval);
    gameInterval = setInterval(moveSnake, 1000); // Start the loop
});

// Direction Buttons
document.querySelector('.snake_up').addEventListener('click', () => {
    if (dy === 0) { dx = 0; dy = -grid; } // Prevent moving directly backward
});
document.querySelector('.snake_down').addEventListener('click', () => {
    if (dy === 0) { dx = 0; dy = grid; }
});
document.querySelector('.snake_left').addEventListener('click', () => {
    if (dx === 0) { dx = -grid; dy = 0; }
});
document.querySelector('.snake_right').addEventListener('click', () => {
    if (dx === 0) { dx = grid; dy = 0; }
});