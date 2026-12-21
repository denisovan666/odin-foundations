const cellRange = document.querySelector('.cell-range');
const colorPicker = document.querySelector('.color');
let isMouseDown = false;

// Initial grid
generateGrid(16);
// Select grid size in cells
cellRange.addEventListener('change', (e) => generateGrid(+e.target.value));
colorPicker.addEventListener('change', resetCellOpacityData);

// Event to change global states of user ability of drawing
document.addEventListener('mousedown', (e) => {
  // Disables dragging
  e.preventDefault();
  isMouseDown = true;
});
document.addEventListener('mouseup', () => (isMouseDown = false));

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

    cell.addEventListener('mouseover', (e) => {
      // If mouse-1 button is held
      if (isMouseDown) {
        changeCellColor(e);
      }
    });

    cell.setAttribute(
      'style',
      `border: 1px solid black; width: ${containerWidth / cells}px; height: ${containerWidth / cells}px;`,
    );

    gridContainer.appendChild(cell);
  }
}

// Will be attached to mouseover event listener to color grid cell
function changeCellColor(e) {
  let element = e.target;

  // If don't have full opacity increase it by 0.1 each time user hovers on it
  if (+element.dataset.opacity <= 1) {
    let updatedOpacity = +element.dataset.opacity + 0.1;
    element.dataset.opacity = updatedOpacity;
    element.style.opacity = updatedOpacity;
  }

  element.style.backgroundColor = colorPicker.value;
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
