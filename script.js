let container = document.querySelector(".container");

let blockSize = 50;
let rows = Math.floor(container.clientHeight / blockSize);
let cols = Math.floor(container.clientWidth / blockSize);

container.style.gridTemplateRows = `repeat(${rows}, ${blockSize}px)`;
container.style.gridTemplateColumns = `repeat(${cols}, ${blockSize}px)`;

let blocks = {};
let snake = [{ x: 3, y: 3 }];
let direction = "down";
let food = randomFood();

let score = 0;
let time = "0-0";

let scoreVal = document.querySelector(".score-val");
let highscoreVal = document.querySelector(".HighScore-val");
let timeVal = document.querySelector(".timeval");

let highscore = localStorage.getItem("HighScore") || 0;
highscoreVal.innerText = highscore;

let interval = null;
let timer = null;

/* GRID */
for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    let block = document.createElement("div");
    block.classList.add("block");
    container.append(block);
    blocks[`${i}-${j}`] = block;
  }
}

/* FOOD */
function randomFood() {
  return {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
}

/* RENDER */
function render() {
  Object.values(blocks).forEach(b => {
    b.className = "block";
    b.innerHTML = "";
  });

  blocks[`${food.x}-${food.y}`].classList.add("food");

  let head = { ...snake[0] };
  if (direction === "up") head.x--;
  if (direction === "down") head.x++;
  if (direction === "left") head.y--;
  if (direction === "right") head.y++;

  if (
    head.x < 0 || head.y < 0 ||
    head.x >= rows || head.y >= cols ||
    snake.some(s => s.x === head.x && s.y === head.y)
  ) {
    gameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    food = randomFood();
    score += 10;
    scoreVal.innerText = score;
  } else {
    snake.pop();
  }

  snake.forEach((s, i) => {
    let block = blocks[`${s.x}-${s.y}`];
    block.classList.add("fill");
    if (i === 0) {
      block.classList.add("head");
      // block.style.backgroundColor="yellow"
      block.innerHTML = `
        <span class="eye left"></span>
        <span class="eye right"></span>
        <span class="tongue"></span>
      `;
    }
  });
}

/* START */
document.querySelector(".Start-btn").onclick = () => {
  document.querySelector(".modals").style.display = "none";
  interval = setInterval(render, 200);
  timer = setInterval(() => {
    let [m, s] = time.split("-").map(Number);
    s++;
    if (s === 60) { m++; s = 0; }
    time = `${m}-${s}`;
    timeVal.innerText = time;
  }, 1000);
};

/* GAME OVER */
function gameOver() {
  clearInterval(interval);
  clearInterval(timer);

  document.querySelector(".modals").style.display = "flex";
  document.querySelector(".start-game").style.display = "none";
  document.querySelector(".Game-over").style.display = "flex";

  document.querySelector(".final-score-val").innerText = score;

  if (score > highscore) {
    highscore = score;
    localStorage.setItem("HighScore", highscore);
    highscoreVal.innerText = highscore;
    document.querySelector(".congrats").classList.remove("hidden");
  }
}

document.querySelector(".Game-over-btn").onclick = () => {
  location.reload();
};

/* CONTROLS */
addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && direction !== "down") direction = "up";
  if (e.key === "ArrowDown" && direction !== "up") direction = "down";
  if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
  if (e.key === "ArrowRight" && direction !== "left") direction = "right";
});
