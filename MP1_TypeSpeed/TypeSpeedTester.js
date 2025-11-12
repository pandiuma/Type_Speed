const sentenceEl = document.getElementById("sentence");
const inputEl = document.getElementById("input");
const resultEl = document.getElementById("result");
const startBtn = document.getElementById("startBtn");

let startTime, endTime, sentenceText;

async function fetchSentence() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    return data.content;
  } catch (error) {
    return "Error fetching sentence. Please check your connection.";
  }
}
async function startTest() {
  inputEl.value = "";
  resultEl.textContent = "";
  startBtn.disabled = true;
  sentenceText = await fetchSentence();
  sentenceEl.textContent = sentenceText;
  inputEl.disabled = false;
  inputEl.focus();
 inputEl.addEventListener("input", startTimerOnce, { once: true });
}
function startTimerOnce() {
  startTime = new Date();
  inputEl.addEventListener("input", checkTyping);
}
function checkTyping() {
  const typedText = inputEl.value;
  
  if (typedText === sentenceText) {
    endTime = new Date();
    const totalTime = (endTime - startTime) / 1000; // seconds
    const wordCount = sentenceText.split(" ").length;
    const wpm = Math.round((wordCount / totalTime) * 60);
    resultEl.textContent = `🎯 Your typing speed is ${wpm} words per minute!`;
    inputEl.disabled = true;
    startBtn.disabled = false;
  }
}

startBtn.addEventListener("click", startTest);