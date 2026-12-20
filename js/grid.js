
// Grid dimensions
const ROWS = 25;
const COLS = 50;

// Starting and ending positions
const START_NODE = { row: 12, col: 10 };
const END_NODE = { row: 12, col: 39 };

// Access grid container
const grid = document.getElementById("grid");

// Store grid nodes
let gridNodes = [];

function createGrid() {

    grid.innerHTML = "";
    gridNodes = [];

    for (let row = 0; row < ROWS; row++) {

        let currentRow = [];

        for (let col = 0; col < COLS; col++) {

            const node = document.createElement("div");

            node.classList.add("node");

            node.dataset.row = row;
            node.dataset.col = col;

            if (
                row === START_NODE.row &&
                col === START_NODE.col
            ) {
                node.classList.add("start");
            }

            else if (
                row === END_NODE.row &&
                col === END_NODE.col
            ) {
                node.classList.add("end");
            }

            // Add click event to create or remove walls
            node.addEventListener("click", function () {

                // Prevent modification of start and end nodes
                if (
                    node.classList.contains("start") ||
                    node.classList.contains("end")
                ) {
                    return;
                }

                // Toggle wall
                node.classList.toggle("wall");

            });


            grid.appendChild(node);

            currentRow.push(node);
        }

        gridNodes.push(currentRow);
    }
}

createGrid();
