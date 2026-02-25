const timer = document.getElementById("timer");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const buttons = document.querySelectorAll("button");

let startTime = 0;
let elapsedTime = 0;
let intervalID = null;
let isRunning = false;

timer.textContent = "00:00:00";

// format helper
function format(num) {
  return num < 10 ? "0" + num : num;
}

// update display
function updateTimer() {
  const now = performance.now();
  elapsedTime = now - startTime;

  const totalMilliseconds = Math.floor(elapsedTime);

  const hours = Math.floor(totalMilliseconds / 3600000);
  const minutes = Math.floor((totalMilliseconds % 3600000) / 60000);
  const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
  const milliseconds = Math.floor((totalMilliseconds % 1000) / 10);

  timer.textContent =
    `${format(hours)}:${format(minutes)}:${format(seconds)}.${format(milliseconds)}`;
}

// active state
function setActiveButton(clickedBtn) {
  buttons.forEach(btn => btn.classList.remove("active"));
  clickedBtn.classList.add("active");
}

// start
startBtn.addEventListener("click", () => {
  if (isRunning) return;

  isRunning = true;
  setActiveButton(startBtn);

  startTime = performance.now() - elapsedTime;

  intervalID = setInterval(updateTimer, 10);
});

// stop
stopBtn.addEventListener("click", () => {
  if (!isRunning) return;

  isRunning = false;
  setActiveButton(stopBtn);
  clearInterval(intervalID);
});

// reset
resetBtn.addEventListener("click", () => {
  isRunning = false;
  clearInterval(intervalID);
  elapsedTime = 0;
  timer.textContent = "00:00:00";
  setActiveButton(resetBtn);
});