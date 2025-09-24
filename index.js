let countEl = document.getElementById("count-el");
let welcomeEl = document.getElementById("welcome-el");
let saveEl = document.getElementById("save-el");
let count = 0;
let name = "Anthony Stock";
let greeting = "Welcome back ";
let waveEmoji = "👋";

function increment() {
  count += 1;
  countEl.textContent = count;
}

function save() {
  let countStr = count + " - ";
  saveEl.textContent += countStr;
  count = 0;
  countEl.textContent = 0;
}

welcomeEl.textContent = greeting + name;
welcomeEl.textContent += "👋";
