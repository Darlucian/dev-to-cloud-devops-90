// ===== Game State =====
let currentLevel = 1;
let secretNumber;
let maxLives;
let livesLeft;
let gameOver = false;
let previousGuesses = [];

// ===== Level Config =====
function getLevelConfig(level) {
  const range = 50 + (level - 1) * 50;
  const lives = 6 + level;
  return { maxNumber: range, lives };
}

// ===== DOM =====
const guessInput     = document.getElementById('guessInput');
const guessBtn       = document.getElementById('guessBtn');
const message        = document.getElementById('message');
const levelDisplay   = document.getElementById('levelDisplay');
const rangeText      = document.getElementById('rangeText');
const battery        = document.getElementById('battery');
const bestScoreEl    = document.getElementById('bestScore');
const resetBestBtn   = document.getElementById('resetBestBtn');
const nextLevelBtn   = document.getElementById('nextLevelBtn');
const newGameBtn     = document.getElementById('newGameBtn');
const guessList      = document.getElementById('guessList');
const gameContainer  = document.getElementById('gameContainer');
const confettiBox    = document.getElementById('confetti');
const particlesBox   = document.getElementById('particles');

// ===== Best Score =====
function getBestLevel() {
  return Number(localStorage.getItem('bestLevel')) || 0;
}

function updateBestScoreDisplay() {
  const best = getBestLevel();
  bestScoreEl.textContent = best > 0 ? `Best Level: ${best}` : 'Best Level: —';
}

function saveBestLevel(level) {
  if (level > getBestLevel()) {
    localStorage.setItem('bestLevel', level);
    updateBestScoreDisplay();
  }
}

// ===== Background Particles =====
function createParticles() {
  particlesBox.innerHTML = '';
  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 10) + 's';
    p.style.animationDelay = Math.random() * 8 + 's';
    p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
    particlesBox.appendChild(p);
  }
}

// ===== Confetti =====
function launchConfetti() {
  confettiBox.innerHTML = '';
  const colors = ['#e94560', '#00d9ff', '#00e676', '#ffab00', '#ff6b81', '#7c4dff'];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
    piece.style.animationDelay = Math.random() * 0.4 + 's';
    piece.style.width = piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confettiBox.appendChild(piece);
  }

  // Clean up after animation
  setTimeout(() => {
    confettiBox.innerHTML = '';
  }, 3500);
}

// ===== Battery =====
function createBattery(totalLives) {
  battery.innerHTML = '';
  for (let i = 0; i < totalLives; i++) {
    const seg = document.createElement('div');
    seg.classList.add('battery-segment', 'full');
    battery.appendChild(seg);
  }
}

function updateBattery() {
  const segments = battery.querySelectorAll('.battery-segment');
  const percentage = livesLeft / maxLives;

  segments.forEach((seg, index) => {
    seg.classList.remove('full', 'medium', 'low');
    if (index < livesLeft) {
      if (percentage > 0.6) seg.classList.add('full');
      else if (percentage > 0.3) seg.classList.add('medium');
      else seg.classList.add('low');
    }
  });
}

// ===== Start Level (with transition) =====
function startLevel(level) {
  // Add transition effect
  gameContainer.classList.add('level-transition');

  setTimeout(() => {
    currentLevel = level;
    const config = getLevelConfig(level);

    secretNumber = Math.floor(Math.random() * config.maxNumber) + 1;
    maxLives = config.lives;
    livesLeft = maxLives;
    gameOver = false;
    previousGuesses = [];

    levelDisplay.textContent = level;
    rangeText.textContent = `1 and ${config.maxNumber}`;
    guessInput.max = config.maxNumber;
    message.textContent = 'Make your first guess!';
    message.className = 'message';
    guessList.innerHTML = '';
    guessInput.value = '';
    guessInput.disabled = false;
    guessBtn.disabled = false;

    nextLevelBtn.classList.add('hidden');
    newGameBtn.classList.add('hidden');

    createBattery(maxLives);
    updateBattery();
    updateBestScoreDisplay();

    // Remove transition
    gameContainer.classList.remove('level-transition');
    guessInput.focus();
  }, 350);
}

// ===== Check Guess =====
function checkGuess() {
  if (gameOver) return;

  const userGuess = Number(guessInput.value);
  const maxNum = getLevelConfig(currentLevel).maxNumber;

  if (!userGuess || userGuess < 1 || userGuess > maxNum) {
    showMessage(`Enter a number between 1 and ${maxNum}`, 'wrong');
    return;
  }

  if (previousGuesses.includes(userGuess)) {
    showMessage('You already tried that number!', 'wrong');
    return;
  }

  previousGuesses.push(userGuess);
  livesLeft--;
  updateBattery();

  // History item
  const li = document.createElement('li');
  li.textContent = userGuess;
  guessList.appendChild(li);

  const difference = Math.abs(userGuess - secretNumber);
  const closeThreshold = Math.max(5, Math.floor(maxNum * 0.08));

  if (userGuess === secretNumber) {
    showMessage(`Level ${currentLevel} Complete! 🎉`, 'correct');
    gameOver = true;
    endLevel(true);
  } else if (livesLeft === 0) {
    showMessage(`Out of lives! The number was ${secretNumber}`, 'wrong');
    gameOver = true;
    endLevel(false);
  } else if (userGuess < secretNumber) {
    showMessage(
      difference <= closeThreshold ? 'Too low... but getting warm!' : 'Too low!',
      difference <= closeThreshold ? 'close' : 'wrong'
    );
  } else {
    showMessage(
      difference <= closeThreshold ? 'Too high... but getting warm!' : 'Too high!',
      difference <= closeThreshold ? 'close' : 'wrong'
    );
  }

  guessInput.value = '';
  guessInput.focus();
}

// Helper for animated message
function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type} pop`;
}

// ===== End Level =====
function endLevel(won) {
  guessInput.disabled = true;
  guessBtn.disabled = true;

  if (won) {
    saveBestLevel(currentLevel);
    launchConfetti();
    nextLevelBtn.classList.remove('hidden');
    newGameBtn.classList.remove('hidden');
    newGameBtn.textContent = 'Restart from Level 1';
  } else {
    newGameBtn.classList.remove('hidden');
    newGameBtn.textContent = 'Try Again';
  }
}

// ===== Events =====
guessBtn.addEventListener('click', checkGuess);

guessInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkGuess();
});

nextLevelBtn.addEventListener('click', () => {
  startLevel(currentLevel + 1);
});

newGameBtn.addEventListener('click', () => {
  startLevel(1);
});

resetBestBtn.addEventListener('click', () => {
  if (confirm('Reset your best level?')) {
    localStorage.removeItem('bestLevel');
    updateBestScoreDisplay();
  }
});

// ===== Init =====
createParticles();
startLevel(1);
