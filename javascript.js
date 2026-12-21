const container = document.querySelector("#container");

for (let i = 1; i <= 16 * 16; i++) {
  const gridCell = document.createElement("div");
  gridCell.classList.add("cell");
  gridCell.textContent = i;
  container.appendChild(gridCell);
}
