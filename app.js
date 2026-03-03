const FOCUS_SECONDS = 20 * 60;
const BREAK_SECONDS = 20;

const button = document.getElementById("focusButton");
const statusLabel = document.getElementById("statusLabel");
const countdownLabel = document.getElementById("countdownLabel");
const helperText = document.getElementById("helperText");
const app = document.querySelector(".app");
const minimalToggle = document.getElementById("minimalToggle");
const minimalModeToggle = document.getElementById("minimalModeToggle");

const STATE = {
  FOCUS: "focus",
  ALERT: "alert",
  BREAK: "break",
};

let currentState = STATE.FOCUS;
let secondsRemaining = FOCUS_SECONDS;
let timer = null;
let hideToggleTimer = null;

const startMinimalMode = app.dataset.startMinimalMode === "true";
const showMinimalToggle = app.dataset.showMinimalToggle !== "false";
const minimalToggleAutohideSeconds = Number.parseInt(
  app.dataset.minimalToggleAutohideSeconds || "8",
  10
);

function formatSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function clearStateClasses() {
  button.classList.remove("state-green", "state-yellow", "state-red", "is-flashing");
}

function applyMinimalMode(enabled) {
  document.body.classList.toggle("minimal-mode", enabled);
}

function showMinimalToggleControl() {
  minimalToggle.classList.remove("is-hidden");
}

function hideMinimalToggleControl() {
  minimalToggle.classList.add("is-hidden");
}

function clearHideToggleTimer() {
  if (!hideToggleTimer) {
    return;
  }

  clearTimeout(hideToggleTimer);
  hideToggleTimer = null;
}

function scheduleMinimalToggleHide() {
  clearHideToggleTimer();
  if (!showMinimalToggle || minimalToggleAutohideSeconds <= 0) {
    return;
  }

  hideToggleTimer = setTimeout(() => {
    hideMinimalToggleControl();
    hideToggleTimer = null;
  }, minimalToggleAutohideSeconds * 1000);
}

function render() {
  clearStateClasses();

  if (currentState === STATE.FOCUS) {
    button.classList.add("state-green");
    statusLabel.textContent = "Focus";
    countdownLabel.textContent = formatSeconds(secondsRemaining);
    helperText.textContent = "Every 20 minutes, look 20 feet away for 20 seconds.";
    button.setAttribute("aria-label", "Focus timer");
    return;
  }

  if (currentState === STATE.ALERT) {
    button.classList.add("state-red", "is-flashing");
    statusLabel.textContent = "Break Time";
    countdownLabel.textContent = "Click";
    helperText.textContent = "Look away now. Click to start your 20-second eye break.";
    button.setAttribute("aria-label", "Start 20 second break");
    return;
  }

  button.classList.add("state-yellow");
  statusLabel.textContent = "Rest";
  countdownLabel.textContent = `${secondsRemaining}s`;
  helperText.textContent = "Keep looking at something about 20 feet away.";
  button.setAttribute("aria-label", "Break in progress");
}

function startInterval() {
  if (timer) {
    clearInterval(timer);
  }

  timer = setInterval(() => {
    if (currentState === STATE.FOCUS) {
      secondsRemaining -= 1;
      if (secondsRemaining <= 0) {
        currentState = STATE.ALERT;
      }
      render();
      return;
    }

    if (currentState === STATE.BREAK) {
      secondsRemaining -= 1;
      if (secondsRemaining <= 0) {
        currentState = STATE.FOCUS;
        secondsRemaining = FOCUS_SECONDS;
      }
      render();
    }
  }, 1000);
}

button.addEventListener("click", () => {
  if (currentState !== STATE.ALERT) {
    return;
  }

  currentState = STATE.BREAK;
  secondsRemaining = BREAK_SECONDS;
  render();
});

if (showMinimalToggle) {
  minimalModeToggle.addEventListener("change", (event) => {
    const enabled = event.target.checked;
    applyMinimalMode(enabled);

    if (!enabled) {
      clearHideToggleTimer();
      showMinimalToggleControl();
      return;
    }

    scheduleMinimalToggleHide();
  });
} else {
  hideMinimalToggleControl();
}

minimalModeToggle.checked = startMinimalMode;
applyMinimalMode(startMinimalMode);
if (startMinimalMode) {
  scheduleMinimalToggleHide();
}
render();
startInterval();
