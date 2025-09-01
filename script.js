const quotes = [
  "Believe you can and you're halfway there.",
  "Start where you are. Use what you have. Do what you can.",
  "Dream big and dare to fail.",
  "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  "You are capable of amazing things."
];

const quoteText = document.getElementById("quote-text");
const newQuoteBtn = document.getElementById("new-quote-btn");

function showNewQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

const bgMusic = document.getElementById("bg-music");
bgMusic.volume = 0.2;

newQuoteBtn.addEventListener("click", () => {
  showNewQuote();
  bgMusic.play();
});
