const cellRange = document.querySelector('.cell-range');
const colorPicker = document.querySelector('.color');

generateGrid(16);
cellRange.addEventListener('change', (e) => generateGrid(+e.target.value));
colorPicker.addEventListener('change', resetCellOpacityData);

// Fills up grid container with cells x cells elements
function generateGrid(cells) {
  const gridContainer = document.querySelector('.cell-container');
  const containerWidth = gridContainer.clientWidth; // Width of grid container

  // Clear grid cells before assigning new grid cell size
  gridContainer.innerHTML = '';

  if (cells > 100 || cells <= 0 || !cells || isNaN(cells)) {
    cells = 50;
  }

  // Create grid of cells x cells size
  for (let i = 0; i < cells * cells; i++) {
    let cell = document.createElement('div');
    // Dataset value used to change opacity of cell
    cell.dataset.opacity = 0;
    cell.classList.add('cell');

    cell.addEventListener('mouseover', changeCellColor);

    cell.setAttribute(
      'style',
      `border: 1px solid black; width: ${containerWidth / cells}px; height: ${containerWidth / cells}px;`,
    );

    gridContainer.appendChild(cell);
  }
}

// Will be attached to mouseover event listener to color grid cell
function changeCellColor() {
  if (+this.dataset.opacity <= 1) {
    let updatedOpacity = +this.dataset.opacity + 0.1;
    this.dataset.opacity = updatedOpacity;
    this.style.opacity = updatedOpacity;
  }

  this.style.backgroundColor = colorPicker.value;
}

/* 
Reset cell opacity data after user changes color. 
Attached to on change event listener to color picker input.
*/
function resetCellOpacityData() {
  document.querySelectorAll('.cell').forEach((cell) => {
    cell.dataset.opacity = 0;
  });
}
