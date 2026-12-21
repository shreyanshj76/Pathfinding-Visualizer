
// Grid dimensions
const ROWS = 25;
const COLS = 50;

// Starting and ending positions
let START_NODE = { row: 12, col: 10 };
let END_NODE = { row: 12, col: 39 };

// Access grid container
const grid = document.getElementById("grid");

// Store grid nodes
let gridNodes = [];

// Default node placement mode
let placementMode = "wall";

// Track the node currently being dragged
let draggedNode = null;
let suppressNextClick = false;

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

            // Add click event to create walls or weighted nodes
            node.addEventListener("click", function () {
            if (suppressNextClick) {
                suppressNextClick = false;
                return;
            }
            // Protect start and end nodes
            if (
                node.classList.contains("start") ||
                node.classList.contains("end")
            ) {
                return;
            }

            // Wall mode
            if (placementMode === "wall") {

                node.classList.remove("weighted");
                node.classList.remove("negative");
                node.classList.toggle("wall");

            }

            // Weighted node mode
            else if (placementMode === "weighted") {

            if (node.classList.contains("wall")) return;

            node.classList.remove("negative");
            node.classList.toggle("weighted");

            }

            // Negative node mode
            else if (placementMode === "negative") {

            if (node.classList.contains("wall")) return;

            node.classList.remove("weighted");
            node.classList.toggle("negative");

            }

            });


            grid.appendChild(node);

            currentRow.push(node);
        }

        gridNodes.push(currentRow);
    }
}

// Detect when Start or End node is selected for dragging
grid.addEventListener("mousedown", function(event) {

    const target = event.target;

    if (target.classList.contains("start")) {
        draggedNode = "start";
    }

    else if (target.classList.contains("end")) {
        draggedNode = "end";
    }

});

// Handle dragging Start and End nodes
grid.addEventListener("mouseup", function(event) {

    if (draggedNode === null) {
        return;
    }
    suppressNextClick = true;

    const target = event.target;

    // Ensure the mouse was released over a grid node
    if (!target.classList.contains("node")) {
        draggedNode = null;
        suppressNextClick = false;
        return;
    }

    // Get target position
    const row = Number(target.dataset.row);
    const col = Number(target.dataset.col);

    // Prevent overlapping Start and End nodes
    if (
        (row === START_NODE.row && col === START_NODE.col) ||
        (row === END_NODE.row && col === END_NODE.col)
    ) {
        draggedNode = null;
        return;
    }

    // Prevent placing nodes on walls or special nodes
    if (
        target.classList.contains("wall") ||
        target.classList.contains("start") ||
        target.classList.contains("end")
    ) {
        draggedNode = null;
        return;
    }

    // Move Start node
    if (draggedNode === "start") {

        const oldStart = gridNodes[START_NODE.row][START_NODE.col];

        oldStart.classList.remove("start");

        target.classList.add("start");

        START_NODE = { row, col };
    }

    // Move End node
    else if (draggedNode === "end") {

        const oldEnd = gridNodes[END_NODE.row][END_NODE.col];

        oldEnd.classList.remove("end");

        target.classList.add("end");

        END_NODE = { row, col };
    }

    draggedNode = null;

});

// Cancel dragging if the mouse is released outside the grid
document.addEventListener("mouseup", function() {
    draggedNode = null;
});

createGrid();
function resetGrid() {

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            const node = gridNodes[row][col];

            node.classList.remove("visited");
            node.classList.remove("path");
        }
    }
}

function clearBoard() {

    // Clear visited nodes and path
    resetGrid();

    // Remove walls and special-weight nodes
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {

            const node = gridNodes[row][col];

            node.classList.remove("wall");
            node.classList.remove("weighted");
            node.classList.remove("negative");
        }
    }
}

function generateRandomMaze() {

    // Clear the existing grid
    clearBoard();

    // Loop through every grid cell
    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            const node = gridNodes[row][col];

            // Protect start and end nodes
            if (
                node.classList.contains("start") ||
                node.classList.contains("end")
            ) {
                continue;
            }

            // Generate a random wall with 30% probability
            if (Math.random() < 0.30) {
                node.classList.add("wall");
            }
        }
    }
}