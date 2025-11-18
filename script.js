let storedCount = localStorage.getItem('myCounterValue');
let count = storedCount ? parseInt(storedCount) : 0; 

const MAX_LIMIT = 10;
const EMOJIS = ['🚀', '🎉', '💡', '✨', '🎈', '💖'];

const counterValueElement = document.getElementById('counter-value');
const btnIncrement = document.getElementById('btn-increment');
const btnDecrement = document.getElementById('btn-decrement');
const btnReset = document.getElementById('btn-reset');

const clickSound = new Audio('https://www.soundjay.com/buttons/beep-07a.mp3');
const resetSound = new Audio('https://www.soundjay.com/buttons/button-2.mp3');


btnIncrement.textContent = 'Tambah (+) ' + EMOJIS[0]; 
btnDecrement.textContent = 'Kurang (-) ' + EMOJIS[1];
btnReset.textContent = 'Reset ' + EMOJIS[2];

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function saveCount() {
    localStorage.setItem('myCounterValue', count);
}

function updateDisplay() {
    counterValueElement.textContent = count;
    
    counterValueElement.style.color = getRandomColor();
    counterValueElement.style.transform = 'scale(1.1)'; 
    
    setTimeout(() => {
        counterValueElement.style.transform = 'scale(1.0)';
    }, 100);

    if (count === MAX_LIMIT) {
        const randomCongratsEmoji = EMOJIS[Math.floor(Math.random() * 3) + 3];
        counterValueElement.style.color = 'magenta';
        counterValueElement.textContent = 'MAX! ' + randomCongratsEmoji; 
    } else if (count === 0) {
        counterValueElement.style.color = '#333';
        counterValueElement.textContent = '0 ' + EMOJIS[1]; 
    } else {
        counterValueElement.textContent = count;
    }
}

btnIncrement.addEventListener('click', function() {
    if (count < MAX_LIMIT) { 
        count++; 
        clickSound.play();
    }
    updateDisplay();
    saveCount();
});

btnDecrement.addEventListener('click', function() {
    if (count > 0) { 
        count--; 
        clickSound.play();
    }
    updateDisplay();
    saveCount();
});

btnReset.addEventListener('click', function() {
    count = 0;
    updateDisplay();
    saveCount();
    resetSound.play();
});

updateDisplay();