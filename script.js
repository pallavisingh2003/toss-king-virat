let remaining = 15;
const timer = document.getElementById("countdown");
const bar = document.getElementById("progressBar");
function renderTimer() {
  if (timer) timer.textContent = `00:${String(remaining).padStart(2, "0")}s`;
  if (bar) bar.style.width = `${(remaining / 15) * 88}%`;
}
renderTimer();
setInterval(() => {
  remaining = remaining > 0 ? remaining - 1 : 15;
  renderTimer();
}, 1000);

