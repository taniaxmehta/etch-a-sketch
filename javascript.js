const container = document.querySelector("#container");
const gridSizeBtn = document.querySelector("button");

function colourCell(cell) {
  let bg = window.getComputedStyle(cell).backgroundColor;
  let newColour;
  const values = bg.match(/[\d.]+/g).map(Number);
  if (values.length === 3) values.push(1);
  if (bg === "rgba(255, 255, 255, 0)") {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    newColour = `rgba(${red}, ${green}, ${blue}, 0.1)`;
  } else {
    newColour = `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${values[3] + 0.1})`;
  }
  return newColour;
}

function generateGrid(size) {
  for (let i = 1; i <= size * size; i++) {
    const gridCell = document.createElement("div");
    gridCell.classList.add("cell");
    let newsize = (1 / size) * 100;
    console.log(newsize);
    gridCell.style.flex = `0 0 ${newsize}%`;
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
      let cellColour = colourCell(cell);
      event.target.style.backgroundColor = cellColour;
    });
  });
}
generateGrid(16);

colourGrid();
