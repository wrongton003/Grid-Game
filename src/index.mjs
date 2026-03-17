import "./styles.css";

const grid = document.getElementById("grid");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const pauseBtn = document.querySelectorAll("button")[1];
const resultTable = document.getElementById("resultTable");
const timeInput = document.getElementById("timeInput");

let squares = [];
let startTime = 0;
let attempt = 0;
let activeIndex = -1;
let intervalId = null;
let isPaused = false;

function createGrid() {
  grid.innerHTML = "";
  squares = [];
  for (let i = 0; i < 25; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.addEventListener("click", () => handleClick(i));
    grid.appendChild(square);
    squares.push(square);
  }
}

function startGame() {
  if (intervalId) clearInterval(intervalId);

  isPaused = false;

  moveBox();
  const time = Number(timeInput.value) * 1000;

  intervalId = setInterval(() => {
    if (!isPaused) moveBox();
  }, time);
}

function moveBox() {
  clearActive();
  activeIndex = Math.floor(Math.random() * 25);
  squares[activeIndex].classList.add("active");
  startTime = Date.now();
}

function handleClick(index) {
  if (isPaused) return;
  if (index !== activeIndex) return;

  const reactionTime = Date.now() - startTime;
  attempt++;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${attempt}</td>
    <td>${reactionTime}</td>
  `;

  resultTable.appendChild(row);

  moveBox();
}

function clearActive() {
  squares.forEach((s) => s.classList.remove("active"));
}

function pauseGame() {
  isPaused = true;
  clearActive();
}

function resetGame() {
  clearInterval(intervalId);
  clearActive();
  resultTable.innerHTML = "";
  attempt = 0;
  activeIndex = -1;
}

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);
pauseBtn.addEventListener("click", pauseGame);

createGrid();
