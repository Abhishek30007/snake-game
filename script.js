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

let snakeElements = [];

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

// Helper to create the visual segment and sync with CSS
function createSegment(x, y) {
    const segment = document.createElement("div");
    segment.classList.add("snake-segment");
    segment.style.left = x + "px";
    segment.style.top = y + "px";
    // We use PREPEND so the newest segment is the :first-child for your CSS red glow
    // prepend is used in the HTML ELEMENTS to add the
    //  new head at the front of the play_box
    play_box.prepend(segment);
    return segment;
}

// here at every interval the snake creates a new head each and every time
// then we check if the head is not on the food position then we
// make the snAke move by removing the tail and adding
// the new head at the front of the array

function moveSnake() {
    // here COORDINATES OF THE HEAD IS CALCULATED 
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // --- Collision Logic (Required to keep snake on board) ---
    if (head.x < 0 || head.x >= play_box.clientWidth || head.y < 0 || head.y >= play_box.clientHeight) {
        return gameOver();
    }
    if (snake.some(part => part.x === head.x && part.y === head.y)) {
        return gameOver();
    }

    snake.unshift(head);

    // create new head element
    const segment = createSegment(head.x, head.y);
    snakeElements.unshift(segment);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        score_of_game.innerText = `Score: ${score}`;
        generateFood();
    } else {
        snake.pop();
        const tail = snakeElements.pop();
        if (tail) tail.remove();
    }
}

// Game Controls
function gameOver() {
    clearInterval(gameInterval);
    alert(`Game Over! Your Score: ${score}`);
    play_box.innerHTML = ''; // Clear board for next game
}

start_btn.addEventListener('click', () => {
    // Reset everything for a new game
    play_box.innerHTML = ''; 
    snake = [{ x: 100, y: 100 }];
    snakeElements = [];
    score = 0;
    score_of_game.innerText = `Score: 0`;
    
    // Draw initial head so it's visible immediately
    const firstHead = createSegment(snake[0].x, snake[0].y);
    snakeElements.push(firstHead);

    dx = grid; // Start moving right automatically
    dy = 0;

    generateFood(); // Automatically generate first food
    
    clearInterval(gameInterval);
    gameInterval = setInterval(moveSnake, 500); // Started at 150ms for smooth play
});

// on that particular click the movement of the sanke is given

// the the sanke will move up only when he is moving left or right (ie the dy should be zero)
document.querySelector('.snake_up').addEventListener('click', () => {
    if (dy === 0) { dx = 0; dy = -grid; } // Prevent moving directly backward
});
document.querySelector('.snake_down').addEventListener('click', () => {
    if (dy === 0) { dx = 0; dy = grid; }
});
// same for left and right movement the snake will move left only 
// when he is moving up or down (ie the dx should be zero)
document.querySelector('.snake_left').addEventListener('click', () => {
    if (dx === 0) { dx = -grid; dy = 0; }
});
document.querySelector('.snake_right').addEventListener('click', () => {
    if (dx === 0) { dx = grid; dy = 0; }
});

// Adding Keyboard support for Arrow Keys
window.addEventListener('keydown', (e) => {
    if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -grid; }
    if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = grid; }
    if (e.key === "ArrowLeft" && dx === 0) { dx = -grid; dy = 0; }
    if (e.key === "ArrowRight" && dx === 0) { dx = grid; dy = 0; }
});