
const buttons = {
    green: document.getElementById('green'),
    red: document.getElementById('red'),
    yellow: document.getElementById('yellow'),
    blue: document.getElementById('blue')
};

const sounds = {
    color_green: new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/bc948cd5fb.mp3'),
    color_red: new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/38006599fd.mp3'),
    color_yellow: new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/fe28030b74.mp3'),
    color_blue: new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/14a10f6bac.mp3'),
    fail: new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/0238991165.mp3')
};

// Modal elements
const menuModal = document.getElementById('menu-modal');
const normalButton = document.getElementById('normal-btn');
const hardButton = document.getElementById('hard-btn');

const normalHighScoreDisplay = document.getElementById('normal-high-score');
const hardHighScoreDisplay = document.getElementById('hard-high-score');

// High scores
let normalHighScore = Number(localStorage.getItem('normalHighScore')) || 0;
let hardHighScore = Number(localStorage.getItem('hardHighScore')) || 0;

normalHighScoreDisplay.textContent = normalHighScore;
hardHighScoreDisplay.textContent = hardHighScore;

// Game variables
let gameMode = '';
let isPlayerTurn = false;
let sequence = [];
let playerSequence = [];
let level = 0;

// Mode buttons
normalButton.addEventListener('click', () => {
    gameMode = 'normal';
    startGame();
});

hardButton.addEventListener('click', () => {
    gameMode = 'hard';
    startGame();
});

// Sound function
function playSound(name) {
    sounds[name].currentTime = 0;
    sounds[name].play();
}

// Button event listeners
Object.keys(buttons).forEach(color => {
    buttons[color].addEventListener('click', () => handlePlayerInput(color));
});

// Handle player input
function handlePlayerInput(color) {
    if (isPlayerTurn === true) {
        clickButton(color);

        playerSequence.push(color);

        const currentIndex = playerSequence.length - 1;

        // Check if the player's input is incorrect
        if (playerSequence[currentIndex] !== sequence[currentIndex]) {
            isPlayerTurn = false;

            setTimeout(() => {
                endGame();
            }, 500);

            return;
        }

        // Check if the player completed the sequence
        if (playerSequence.length === sequence.length) {
            isPlayerTurn = false;

            showSuccessMessage();

            setTimeout(() => {
                nextRound();
            }, 1000);
        }
    }
}

// Player button animation and sound
function clickButton(color) {
    const button = buttons[color];

    button.classList.add('lit-click');

    playSound(`color_${color}`);

    setTimeout(() => {
        button.classList.remove('lit-click');
    }, 100);
}

// Computer button animation
function lightUpButton(color) {
    const button = buttons[color];

    button.classList.add('lit');

    setTimeout(() => {
        button.classList.remove('lit');
    }, 400);
}

// Play sequence
function playSequence() {
    const sequenceToPlay = gameMode === 'normal'
        ? sequence
        : [sequence[sequence.length - 1]];

    sequenceToPlay.forEach((color, index) => {
        setTimeout(() => {
            lightUpButton(color);
        }, (index + 1) * 600);
    });

    setTimeout(() => {
        isPlayerTurn = true;
    }, (sequenceToPlay.length + 1) * 600);
}

// Start next round
function nextRound() {
    isPlayerTurn = false;
    playerSequence = [];
    level++;

    document.getElementById('level-display').textContent = level;

    const colors = Object.keys(buttons);
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    sequence.push(randomColor);

    playSequence();
}

// Game over
function endGame() {
    playSound('fail');

    // Update the correct high score
    if (gameMode === 'normal') {
        if (level > normalHighScore) {
            normalHighScore = level;
            localStorage.setItem('normalHighScore', normalHighScore);
        }
    } else {
        if (level > hardHighScore) {
            hardHighScore = level;
            localStorage.setItem('hardHighScore', hardHighScore);
        }
    }

    // Update high score displays
    normalHighScoreDisplay.textContent = normalHighScore;
    hardHighScoreDisplay.textContent = hardHighScore;

    // Update modal text
    document.getElementById('modal-title').textContent = 'Game Over!';

    document.getElementById('modal-message').textContent =
        `You reached level ${level} in ${gameMode} mode.`;

    menuModal.classList.add('show');
}

// Success message
function showSuccessMessage() {
    const message = document.getElementById('success-message');

    message.classList.remove('hidden');

    setTimeout(() => {
        message.classList.add('hidden');
    }, 600);
}

// Start game
function startGame() {
    level = 0;
    sequence = [];
    playerSequence = [];
    isPlayerTurn = false;

    if (gameMode === 'normal') {
    document.body.classList.remove('hard-bg');
} else {
    document.body.classList.add('hard-bg');
}

    document.getElementById('modal-title').textContent = 'Welcome to Simon Says!';
    document.getElementById('modal-message').textContent = 'Choose your difficulty!';

    menuModal.classList.remove('show');

    nextRound();
}
