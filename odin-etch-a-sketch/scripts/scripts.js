const cellRange = document.querySelector('.cell-range');

generateGrid(16);
cellRange.addEventListener('change', (e) => generateGrid(+e.target.value));

// Fills up grid container with cells x cells elements
function generateGrid(cells) {
  const gridContainer = document.querySelector('.grid-container');
  const containerWidth = gridContainer.clientWidth; // Width of grid container

  gridContainer.innerHTML = '';

  if (cells > 100 || cells <= 0 || !cells || isNaN(cells)) {
    cells = 50;
  }

  for (let i = 0; i < cells * cells; i++) {
    let cell = document.createElement('div');

    cell.setAttribute(
      'style',
      `outline: 1px solid black; width: ${containerWidth / cells}px; height: ${containerWidth / cells}px;`,
    );

    gridContainer.appendChild(cell);
  }
}
