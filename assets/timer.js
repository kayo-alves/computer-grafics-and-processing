(function () {
  "use strict";

  var timer = document.querySelector("[data-timer]");
  if (!timer) return;

  var display = timer.querySelector("[data-timer-display]");
  var startButton = timer.querySelector("[data-timer-start]");
  var pauseButton = timer.querySelector("[data-timer-pause]");
  var resetButton = timer.querySelector("[data-timer-reset]");
  var totalSeconds = parseInt(timer.getAttribute("data-minutes") || "20", 10) * 60;
  var remaining = totalSeconds;
  var interval = null;

  function render() {
    var minutes = Math.floor(remaining / 60);
    var seconds = remaining % 60;
    display.textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  }

  function stop() {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  function tick() {
    remaining -= 1;
    if (remaining <= 0) {
      remaining = 0;
      render();
      stop();
      timer.classList.add("done");
      return;
    }
    render();
  }

  if (startButton) {
    startButton.addEventListener("click", function () {
      if (interval || remaining <= 0) return;
      timer.classList.remove("done");
      interval = setInterval(tick, 1000);
    });
  }

  if (pauseButton) {
    pauseButton.addEventListener("click", stop);
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      stop();
      remaining = totalSeconds;
      timer.classList.remove("done");
      render();
    });
  }

  render();
})();
