const container = document.querySelector("#container");
const gridSizeBtn = document.querySelector("button");

generateGrid(16);

function generateGrid(size) {
  for (let i = 1; i <= size * size; i++) {
    const gridCell = document.createElement("div");
    gridCell.classList.add("cell");
    let newSize = (960 / size - 4).toString() + "px";
    gridCell.style.width = newSize;
    gridCell.style.height = newSize;
    gridCell.textContent = i;
    container.appendChild(gridCell);
  }
}

gridSizeBtn.addEventListener("click", () => {
  let gridSize = prompt("Enter a new grid size (max 100)");
  //if user cancels then do nothing
  container.replaceChildren();

  generateGrid(gridSize);
  console.log(1);
});

let cells = document.querySelectorAll(".cell");
console.log(2);

cells.forEach((cell) => {
  cell.addEventListener("mouseover", (event) => {
    event.target.style.backgroundColor = "orange";
  });
});
