const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const box = 20;
const gridSize = canvas.width / box;

let score = 0;
let snake = [{ x: 9 * box, y: 10 * box }];
let food = generateFood();
let d = null;
let changingDirection = false;

document.addEventListener("keydown", direction);

function direction(event) {
    if (changingDirection) return;
    if (event.key === "ArrowLeft" && d !== "RIGHT") { d = "LEFT"; changingDirection = true; }
    else if (event.key === "ArrowUp" && d !== "DOWN") { d = "UP"; changingDirection = true; }
    else if (event.key === "ArrowRight" && d !== "LEFT") { d = "RIGHT"; changingDirection = true; }
    else if (event.key === "ArrowDown" && d !== "UP") { d = "DOWN"; changingDirection = true; }
}

function generateFood() {
    let newFood;
    while (true) {
        newFood = {
            x: Math.floor(Math.random() * gridSize) * box,
            y: Math.floor(Math.random() * gridSize) * box
        };
        if (!collision(newFood, snake)) break;
    }
    return newFood;
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) return true;
    }
    return false;
}

function draw() {
    changingDirection = false;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "#4caf50" : "#8bc34a";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#121212";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    ctx.fillStyle = "#ff5252";
    ctx.fillRect(food.x, food.y, box, box);

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (d === "LEFT") snakeX -= box;
    if (d === "UP") snakeY -= box;
    if (d === "RIGHT") snakeX += box;
    if (d === "DOWN") snakeY += box;

    if (d !== null) {
        if (snakeX === food.x && snakeY === food.y) {
            score++;
            document.getElementById("score").innerText = score;
            food = generateFood();
        } else {
            snake.pop();
        }

        let newHead = { x: snakeX, y: snakeY };

        if (
            snakeX < 0 ||
            snakeX >= canvas.width ||
            snakeY < 0 ||
            snakeY >= canvas.height ||
            collision(newHead, snake)
        ) {
            clearInterval(game);
            alert("Game Over ! Votre score : " + score);
            return;
        }

        snake.unshift(newHead);
    }
}

let game = setInterval(draw, 120);
