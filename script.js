// Select elements
const toggleModeBtn = document.getElementById("toggleMode");
const changeColorBtn = document.getElementById("changeColor");
const factBtn = document.getElementById("factBtn");
const addBoxBtn = document.getElementById("addBox");
const boxContainer = document.getElementById("boxContainer");

// Dark/Light Mode Toggle
toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Change background color of all boxes
changeColorBtn.addEventListener("click", () => {
  const boxes = document.querySelectorAll(".box");
  boxes.forEach((box) => {
    box.style.background = getRandomColor();
  });
});

// Hover Button → show fact alert
const facts = [
  "Bananas are berries, but strawberries aren’t!",
  "Honey never spoils 🍯",
  "Octopuses have 3 hearts 🐙",
  "Sharks existed before trees 🌳",
  "A day on Venus is longer than a year there!",
];
factBtn.addEventListener("mouseenter", () => {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  alert(randomFact);
});

// Add Random Box
addBoxBtn.addEventListener("click", () => {
  const newBox = document.createElement("div");
  newBox.classList.add("box");
  newBox.textContent = "Box " + (boxContainer.children.length + 1);
  newBox.style.background = getRandomColor();
  boxContainer.appendChild(newBox);
});

// Helper → Random Color Generator
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
