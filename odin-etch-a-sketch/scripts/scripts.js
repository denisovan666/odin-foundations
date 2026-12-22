const gridContainer = document.querySelector('.cell-container');
const cellRange = document.querySelector('.cell-range');
const colorPicker = document.querySelector('.color');
let isMouseDown = false;

// Initial grid.
generateGrid(16);
// Event listener to select grid size in n cells with help of input-range html element.
cellRange.addEventListener('change', (e) => generateGrid(+e.target.value));
colorPicker.addEventListener('change', resetCellOpacityData);

/*
Event to toggle global state for isMouseDown. 
Is used so user can drawn only when he is hovering 
over cell and holding mouse-1 button at same time.
*/
gridContainer.addEventListener('mousedown', (e) => {
  // Disables default dragging inside grid container.
  e.preventDefault();
  e.stopPropagation();
  isMouseDown = true;
  changeCellColor(e.target);
});

gridContainer.addEventListener('mouseover', (e) => {
  // If mouse-1 button is held.
  if (isMouseDown) {
    changeCellColor(e.target);
  }
});

/* 
Attached to document, so when user releases mouse-1 outside div container 
and drags cursor back to container it does not keep drawing.
*/
document.addEventListener('mouseup', () => (isMouseDown = false));

// Fills up grid container with cells * cells elements.
function generateGrid(cells) {
  const containerWidth = gridContainer.clientWidth; // Width of grid container.

  // Clear grid cells before filling grid container with new cells.
  gridContainer.innerHTML = '';

  if (cells > 100 || cells <= 0 || !cells || isNaN(cells)) {
    cells = 50;
  }

  // Create grid of cells * cells size.
  for (let i = 0; i < cells * cells; i++) {
    let cell = document.createElement('div');
    // Dataset value used to change opacity of cell.
    cell.dataset.opacity = 0;
    cell.classList.add('cell');

    cell.setAttribute(
      'style',
      `border: 1px solid black; width: ${containerWidth / cells}px; height: ${containerWidth / cells}px;`,
    );

    gridContainer.appendChild(cell);
  }
}

// Will be attached to mouseover event listener to color grid cell
function changeCellColor(element) {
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
Attached to change event listener on color picker input.
*/
function resetCellOpacityData() {
  document.querySelectorAll('.cell').forEach((cell) => {
    cell.dataset.opacity = 0;
  });
}
