const container = document.querySelector("#container");
const gridSizeBtn = document.querySelector("button");

function randomRGB() {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);
  return `rgb(${red} ${green} ${blue})`;
}

function generateGrid(size) {
  for (let i = 1; i <= size * size; i++) {
    const gridCell = document.createElement("div");
    gridCell.classList.add("cell");
    let newSize;
    if (size > 34) {
      gridCell.style.borderWidth = "1px";
      newSize = (960 / size - 2).toString() + "px";
    } else {
      newSize = (960 / size - 4).toString() + "px";
    }

    //surely I can refactor that above if statement into something nicer
    gridCell.style.width = newSize;
    gridCell.style.height = newSize;
    container.appendChild(gridCell);
  }
}

gridSizeBtn.addEventListener("click", () => {
  let gridSize = prompt("Enter a new grid size (max 100)");
  if (!gridSize) return;
  container.replaceChildren();
  generateGrid(gridSize);
  colourGrid();
});

function colourGrid() {
  let cells = document.querySelectorAll(".cell");
  cells.forEach((cell) => {
    cell.addEventListener("mouseover", (event) => {
      let cellColour = randomRGB();
      event.target.style.backgroundColor = cellColour;
    });
  });
}
generateGrid(16);

colourGrid();
