const container = document.querySelector("#container");

for (let i = 1; i <= 16 * 16; i++) {
  const gridCell = document.createElement("div");
  gridCell.classList.add("cell");
  gridCell.textContent = i;
  container.appendChild(gridCell);
}

const cells = document.querySelectorAll(".cell");

cells.forEach((cell) => {
  cell.addEventListener("mouseover", (event) => {
    event.target.style.backgroundColor = "orange";
  });
});
