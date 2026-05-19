const WORK_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;
const STORAGE_KEY = 'pomodoroSessionCount';

let remainingSeconds = WORK_DURATION;
let currentMode = 'work';
let timerInterval = null;
let isRunning = false;
let isPaused = false;
let hasStarted = false;
let sessionCount = 0;
let audioContext = null;

const elements = {
  startButton: null,
  pauseButton: null,
  resumeButton: null,
  resetButton: null,
  timerDisplay: null,
  sessionType: null,
  sessionCount: null,
  progressRing: null,
  timerCard: null,
};

function bindDOMElements() {
  elements.startButton = document.getElementById('start-button');
  elements.pauseButton = document.getElementById('pause-button');
  elements.resumeButton = document.getElementById('resume-button');
  elements.resetButton = document.getElementById('reset-button');
  elements.timerDisplay = document.querySelector('.timer-display');
  elements.sessionType = document.querySelector('.session-type');
  elements.sessionCount = document.getElementById('session-count');
  elements.progressRing = document.querySelector('.progress-ring');
  elements.timerCard = document.querySelector('.timer-card');
}

function loadSessionCount() {
  const savedCount = localStorage.getItem(STORAGE_KEY);
  sessionCount = savedCount !== null ? Number(savedCount) || 0 : 0;
}

function saveSessionCount() {
  localStorage.setItem(STORAGE_KEY, String(sessionCount));
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

function updateTimerDisplay(seconds) {
  elements.timerDisplay.textContent = formatTime(seconds);
}

function updateProgressCircle(remaining, total) {
  const progress = Math.round((1 - remaining / total) * 100);
  elements.progressRing.style.setProperty('--progress', progress);
}

function renderControls() {
  elements.startButton.disabled = isRunning || hasStarted;
  elements.pauseButton.disabled = !isRunning;
  elements.resumeButton.disabled = !isPaused;
}

function render() {
  const totalSeconds = currentMode === 'work' ? WORK_DURATION : BREAK_DURATION;
  elements.sessionType.textContent = currentMode === 'work' ? 'Work' : 'Break';
  elements.sessionCount.textContent = sessionCount;
  elements.timerCard.classList.toggle('work', currentMode === 'work');
  elements.timerCard.classList.toggle('break', currentMode !== 'work');
  updateTimerDisplay(remainingSeconds);
  updateProgressCircle(remainingSeconds, totalSeconds);
  renderControls();
}

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

function playTransitionSound() {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = currentMode === 'work' ? 740 : 520;
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + 0.14);
}

function switchSession() {
  if (currentMode === 'work') {
    sessionCount += 1;
    saveSessionCount();
    currentMode = 'break';
    remainingSeconds = BREAK_DURATION;
  } else {
    currentMode = 'work';
    remainingSeconds = WORK_DURATION;
  }

  playTransitionSound();
  render();
}

function tick() {
  if (remainingSeconds <= 0) {
    switchSession();
    return;
  }

  remainingSeconds -= 1;

  if (remainingSeconds <= 0) {
    switchSession();
    return;
  }

  updateTimerDisplay(remainingSeconds);
  const totalSeconds = currentMode === 'work' ? WORK_DURATION : BREAK_DURATION;
  updateProgressCircle(remainingSeconds, totalSeconds);
}

function startTimer() {
  if (isRunning) {
    return;
  }

  hasStarted = true;
  isPaused = false;
  isRunning = true;

  timerInterval = setInterval(tick, 1000);
  render();
}

function pauseTimer() {
  if (!isRunning) {
    return;
  }

  isRunning = false;
  isPaused = true;
  clearInterval(timerInterval);
  timerInterval = null;
  render();
}

function resumeTimer() {
  if (isRunning || !isPaused) {
    return;
  }

  isRunning = true;
  isPaused = false;
  timerInterval = setInterval(tick, 1000);
  render();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  isPaused = false;
  hasStarted = false;
  currentMode = 'work';
  remainingSeconds = WORK_DURATION;
  render();
}

function attachEvents() {
  elements.startButton.addEventListener('click', startTimer);
  elements.pauseButton.addEventListener('click', pauseTimer);
  elements.resumeButton.addEventListener('click', resumeTimer);
  elements.resetButton.addEventListener('click', resetTimer);
}

function initApp() {
  bindDOMElements();
  loadSessionCount();
  attachEvents();
  render();
}

initApp();
