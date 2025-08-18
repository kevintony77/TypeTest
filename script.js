const modes = document.querySelectorAll('.timeMode, .wordMode');
const blurBG = document.querySelector('.blurBG');
const quantityPicker = document.querySelector('.quantityPicker');
let timer = document.querySelector('.timer');
let selectedQuantity = 30;
let selectedMode = 'Time';
let WPMModal = document.querySelector('.WPM');
modes.forEach(mode => {
    mode.addEventListener('click', () => {
        modes.forEach(m => { m.classList.remove('selected') });
        mode.classList.add('selected');
        selectedMode = mode.innerText;
        newTest();
    })

})
const quantities = document.querySelectorAll('.quantity');
quantities.forEach(numb => {
    numb.addEventListener('click', () => {
        quantities.forEach(q => { q.classList.remove('selected') });
        numb.classList.add('selected');
        if (numb.classList.contains('customQuantity')) {
            selectedQuantity = 15;
        } else {
            selectedQuantity = parseInt(numb.innerText)
        }
        newTest();
    })

})
document.querySelector('.customQuantity').addEventListener('click', (e) => {
    blurBG.style.display = 'flex';
    quantityPicker.style.display = 'flex';
})
document.querySelector('.enterQuantity').addEventListener('click', (e) => {
    selectedQuantity = parseInt(document.querySelector('.inputQuantity').value);
    newTest();
})
document.querySelector('.enterQuantity').addEventListener('click', e => {
    if (quantityPicker.style.display == 'flex') {
        blurBG.style.display = 'none';
        quantityPicker.style.display = 'none';
    }
})
blurBG.addEventListener('click', e => {
    if (quantityPicker.style.display == 'flex') {
        blurBG.style.display = 'none';
        quantityPicker.style.display = 'none';
    } else if (WPMModal.style.display == 'flex') {
        blurBG.style.display = 'none';
        WPMModal.style.display = 'none';
    }
})
const words = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have",
    "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
    "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
    "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
    "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
    "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
    "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
    "back", "after", "use", "two", "how", "our", "work", "first", "well", "way"
];
let wordCount = 50; // NUMBER OF WORDS
let restartBtn = document.querySelector('.restartBtn');
let caret;
let timerId;
let letters;
let correctWords = 0;
let time;
let WPM = 0;
const container = document.querySelector('.container');
container.focus();
restartBtn.addEventListener('click', e => {
    newTest();
    container.focus();
})
restartBtn.addEventListener('keydown', e => {
    if (e.key == 'Enter') {
        newTest();
        container.focus();
    }
})
document.querySelector('.close').addEventListener('click', e => {
    blurBG.style.display = 'none';
    document.querySelector('.WPM').style.display = 'none';
})
document.querySelector('.close').addEventListener('keydown', e => {
    if (e.key == 'Enter') {
        blurBG.style.display = 'none';
        document.querySelector('.WPM').style.display = 'none';
    }
})
function showWPM() {
    document.querySelector('.WPM').style.display = 'flex';
    blurBG.style.display = 'flex';
    document.querySelector('.result').innerText = WPM;
}
// FUNCTION TO GENERATE A NEW TEST.
function WPMCalc() {
    correctWords = 0;
    for (let i = 0; i < container.children.length; i++) {
        const lettersInWord = Array.from(container.children[i].children);
        const allCorrect = lettersInWord.every(letter =>
            letter.classList.contains('correctLetter')
        );
        if (allCorrect) {
            correctWords++; // increment WPM
        }
    }

    WPM = parseInt(correctWords * 60 / time);
}
function startTimer() {
    document.querySelector('.options').style.display = 'none';
    timer.style.display = 'flex';
    timer.innerText = selectedQuantity;
    timeLeft = selectedQuantity;
    timerId = setInterval(function () {
        timeLeft--;
        document.querySelector(".timer").innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerId);
            WPMCalc(time = selectedQuantity);
            showWPM();
            newTest();
        }
    }, 1000);
}
let startWordsTime, stopWordsTime, totalWordsTime;

function startWordTimer() {
    startWordsTime = Date.now(); // Save start time when typing begins
}

function stopWordTimer() {
    stopWordsTime = Date.now(); // Save end time when typing finishes
    totalWordsTime = (stopWordsTime - startWordsTime) / 1000; // total time in seconds
}
function newTest() {
    correctWords = 0;
    container.scrollTop = 0;
    if (selectedMode == 'Word') {
        wordCount = selectedQuantity;
    } else if (selectedMode == 'Time') {
        wordCount = 10 / 3 * selectedQuantity;
    }
    timer.style.display = 'none';
    document.querySelector('.options').style.display = 'flex';
    if (timerId) {
        clearInterval(timerId);
        timer.innerText = selectedQuantity;
    };
    container.innerHTML = `
            <svg width="3.5" height="35" xmlns="http://www.w3.org/2000/svg" class="caret blink">
                <rect width="3.5" height="35" fill="" />
            </svg>`;
    caret = document.querySelector('.caret');
    for (let i = 0; i < wordCount; i++) {
        const newWord = document.createElement('div'); // CREATING A NEW EMPTY WORD DIV
        newWord.classList.add('word');
        words[Math.floor(Math.random() * words.length)].split('').forEach(item => {
            const newLet = document.createElement('div');
            newLet.classList.add('letter');
            newLet.innerText = item;
            newWord.appendChild(newLet);
        })
        if (i != wordCount - 1) {
            console.log(wordCount);
            const newLet = document.createElement('div');
            newLet.innerText = '\u00A0';
            newLet.classList.add('space', 'letter')
            newWord.appendChild(newLet);
        }
        container.appendChild(newWord);

    }
    currentLetter = 0;
    letters = document.querySelectorAll('.letter')
}
newTest();
document.addEventListener('keydown', event => {
    if (event.key === ' ' && getComputedStyle(blurBG).display === "none") {
        event.preventDefault(); // stops scrollbar jump
    }
    if ((/^[a-z.,;:'"!? ]$/i.test(event.key) || event.key === 'Backspace')
        && getComputedStyle(blurBG).display === "none"
    ) {

        if (caret.classList.contains('blink')) { // FIRST CHARACTER CHECK
            caret.classList.remove('blink');
            if (selectedMode == 'Time') {
                startTimer();
            } else {
                startWordTimer();
                document.querySelector('.options').style.display = 'none';
            }
        }
        if (event.key == "Backspace") {
            if (currentLetter != 0) {
                currentLetter = currentLetter - 1;
                letters[currentLetter].classList.remove('correctLetter', 'wrongLetter', 'wrongSpace');
            }

        } else {
            console.log(event.key == letters[currentLetter].innerText)
            if (letters[currentLetter].innerText == "\u00A0" && event.key != " ") {
                letters[currentLetter].classList.add('wrongSpace')
            } else if (event.key == letters[currentLetter].innerText || letters[currentLetter].innerText == "\u00A0" && event.key == " ") {
                letters[currentLetter].classList.add('correctLetter');
            } else {
                letters[currentLetter].classList.add('wrongLetter');
            }
            currentLetter++;
        }
        try {
            caret.style.left = letters[currentLetter].getBoundingClientRect().left;
        } catch (error) {
            caret.style.left = `${parseFloat(letters[currentLetter - 1].getBoundingClientRect().left) + parseFloat(letters[currentLetter - 1].getBoundingClientRect().width)}px`;
        }
        if (currentLetter == letters.length) {
            if (selectedMode == 'Word') {
                stopWordTimer();
                WPMCalc(time = totalWordsTime);
                showWPM();
                newTest();
            } else if (selectedMode == 'Time') {
                clearInterval(timerId);
                WPMCalc(time = selectedQuantity);
                showWPM();
                newTest();
            }
        }


        container.scrollTop = caret.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 44;
        caret.style.top = letters[currentLetter].getBoundingClientRect().top;
    }


})