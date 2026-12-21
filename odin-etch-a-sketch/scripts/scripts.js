const squareRange = document.querySelector('.square-range');

generateGrid(16);
squareRange.addEventListener('change', (e) => generateGrid(+e.target.value));

// Fills up grid container with gridSize x gridSize elements
function generateGrid(gridSize) {
  const gridContainer = document.querySelector('.grid-container');
  const containerWidth = gridContainer.clientWidth; // Width of grid container

  gridContainer.innerHTML = '';

  if (gridSize > 100 || gridSize <= 0 || !gridSize || isNaN(gridSize)) {
    gridSize = 50;
  }

  for (let i = 0; i < gridSize * gridSize; i++) {
    square.setAttribute(
      'style',
      `outline: 1px solid black; width: ${containerWidth / gridSize}px; height: ${containerWidth / gridSize}px;`,
    );

    gridContainer.appendChild(square);
  }
}
