let gridSize = 16;

const gridContainer = document.querySelector(".container");

let createGrid = (size) => {
  for (let i = 0; i < size; i++) {
    const row = document.createElement("div");
    row.setAttribute("id", "row");
    gridContainer.appendChild(row);
    for (let j = 0; j < size; j++) {
      const grid = document.createElement("div");
      grid.setAttribute("id", "grid");
      row.appendChild(grid);
    }
  }
};

let resizeGrid = (size) => {
  gridContainer.textContent = "";
  createGrid(size);
};

let getRandomColor = () =>
  "#" +
  Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");

createGrid(gridSize);

const sizeButton = document.querySelector(".sizeButton");

sizeButton.addEventListener("click", () => {
  let newSize = parseInt(prompt("Select your new grid size (maximum 100):"));
  if (newSize > 100 || isNaN(newSize)) {
    alert("Error, select a number below 100");
  } else {
    gridSize = newSize;
    resizeGrid(gridSize);
  }
});

const clearButton = document.querySelector(".clearButton");

clearButton.addEventListener("click", () => {
  resizeGrid(gridSize);
});

const pixels = document.querySelectorAll("#grid");

gridContainer.addEventListener("mouseover", (e) => {
  if (e.target.closest("#grid")) {
    const pixel = e.target;
    pixel.style.backgroundColor = getRandomColor();
    if (window.getComputedStyle(pixel).opacity > 0) {
      pixel.style.opacity = window.getComputedStyle(pixel).opacity - 0.1;
    }
  }
});
