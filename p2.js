let startTime = 0,
    elapsed = 0,
    timerInterval;
let lastLapElapsed = 0;  

const display = document.getElementById('display');
const lapsContainer = document.getElementById('laps');
const btnStart = document.getElementById('start');
const btnLap = document.getElementById('lap');
const btnStop = document.getElementById('stop');
const btnReset = document.getElementById('reset');

function formatTime(ms) {
  const d = new Date(ms);
  const h = String(d.getUTCHours()).padStart(2, '0');
  const m = String(d.getUTCMinutes()).padStart(2, '0');
  const s = String(d.getUTCSeconds()).padStart(2, '0');
  const cs = String(Math.floor(d.getUTCMilliseconds() / 10)).padStart(2, '0');
  return `${h}:${m}:${s}.${cs}`;
}

function updateButtons(isRunning) {
  btnStart.disabled = isRunning;
  btnStop.disabled = !isRunning;
  btnLap.disabled = !isRunning;
}

function startTimer() {
  startTime = Date.now() - elapsed;
  timerInterval = setInterval(() => {
    elapsed = Date.now() - startTime;
    display.textContent = formatTime(elapsed);
  }, 10);
  updateButtons(true);
}

function stopTimer() {
  clearInterval(timerInterval);
  updateButtons(false);
}

function resetTimer() {
  stopTimer();
  elapsed = lastLapElapsed = 0;
  display.textContent = '00:00:00.00';
  lapsContainer.innerHTML = '';
}

function lapTimer() {
  const lapTime = elapsed - lastLapElapsed; 
  lastLapElapsed = elapsed;

  const lapEntry = document.createElement('div');
  lapEntry.classList.add('lap-entry');

  lapEntry.innerHTML = `
    <strong>Total:</strong> ${formatTime(elapsed)}
    &nbsp;|&nbsp;
    <strong>Lap:</strong> ${formatTime(lapTime)}
  `;

  lapsContainer.appendChild(lapEntry);
}

btnStart.addEventListener('click', startTimer);
btnStop.addEventListener('click', stopTimer);
btnLap.addEventListener('click', lapTimer);
btnReset.addEventListener('click', resetTimer);

updateButtons(false);