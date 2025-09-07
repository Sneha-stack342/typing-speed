const quoteDisplay = document.getElementById("quote");
const inputField = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart");

let quote = "";
let time = 0;
let timer = null;
let started = false;

const sampleQuotes = [
  "Typing is the key to communication in the digital world.",
  "Speed and accuracy make you a typing champion.",
  "Practice makes a person perfect in typing.",
  "Focus on your fingers and trust your mind."
];

// Load random quote
function loadQuote() {
  quote = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
  quoteDisplay.innerText = quote;
  inputField.value = "";
  resetStats();
}

// Start timer
function startTimer() {
  timer = setInterval(() => {
    time++;
    timeDisplay.textContent = time;
    updateStats();
  }, 1000);
}

// Stop timer
function stopTimer() {
  clearInterval(timer);
}

// Update WPM and accuracy
function updateStats() {
  const text = inputField.value.trim();
  const wordsTyped = text.split(/\s+/).length;
  const wpm = Math.round((wordsTyped / time) * 60);
  const correctChars = countCorrectChars(text, quote);
  const accuracy = Math.round((correctChars / quote.length) * 100);

  wpmDisplay.textContent = isNaN(wpm) ? 0 : wpm;
  accuracyDisplay.textContent = isNaN(accuracy) ? 100 : accuracy;
}

// Count correct characters
function countCorrectChars(input, quote) {
  let count = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === quote[i]) {
      count++;
    }
  }
  return count;
}

// Reset all values
function resetStats() {
  time = 0;
  timeDisplay.textContent = "0";
  wpmDisplay.textContent = "0";
  accuracyDisplay.textContent = "100";
  started = false;
  stopTimer();
}

// Event listeners
inputField.addEventListener("input", () => {
  if (!started) {
    started = true;
    startTimer();
  }

  if (inputField.value.trim() === quote) {
    stopTimer();
    updateStats();
  }
});

restartBtn.addEventListener("click", loadQuote);

// Initialize
loadQuote();
