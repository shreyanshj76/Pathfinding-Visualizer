console.log("Pathfinding Visualizer Loaded Successfully!");

// Access statistics elements
const pathFoundDisplay = document.getElementById("path-found");
const totalDistanceDisplay = document.getElementById("total-distance");
const nodesVisitedDisplay = document.getElementById("nodes-visited");
const pathLengthDisplay = document.getElementById("path-length");
const executionTimeDisplay = document.getElementById("execution-time");

// Access Algorithm Information elements
const algorithmName = document.getElementById("algorithm-name");
const algorithmDescription = document.getElementById("algorithm-description");
const timeComplexity = document.getElementById("time-complexity");
const spaceComplexity = document.getElementById("space-complexity");
const shortestPath = document.getElementById("shortest-path");
const negativeWeights = document.getElementById("negative-weights");

// Access BFS button
const bfsButton = document.getElementById("visualize-bfs");

const bellmanFordButton = document.getElementById("visualize-bellman-ford");

// Access Stop button
const stopButton = document.getElementById("stop-visualization");

// Track whether visualization should stop
let stopRequested = false;

// Stop visualization when button is clicked
stopButton.addEventListener("click", function() {
    stopRequested = true;
});

// Access Clear buttons
const clearPathButton = document.getElementById("clear-path");
const clearBoardButton = document.getElementById("clear-board");

const generateMazeButton = document.getElementById("generate-maze");

// Access animation speed controls
const animationSpeedSlider = document.getElementById("animation-speed");
const speedValueDisplay = document.getElementById("speed-value");

const wallModeButton = document.getElementById("wall-mode");
const weightedModeButton = document.getElementById("weighted-mode");
const negativeModeButton = document.getElementById("negative-mode");

// Animation delay
let animationSpeed = 20;

// Delay function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Update animation speed
animationSpeedSlider.addEventListener("input", function() {

    animationSpeed = Number(animationSpeedSlider.value);

    speedValueDisplay.textContent = animationSpeed + " ms";

});

function updateStatistics(result, executionTime) {

    pathFoundDisplay.textContent = result.found ? "Yes" : "No";

    totalDistanceDisplay.textContent =
        result.negativeCycle
            ? "Negative Cycle"
            : result.found
                ? result.distance ?? result.path.length - 1
                : "N/A";

    nodesVisitedDisplay.textContent = result.visitedNodes.length;

    pathLengthDisplay.textContent =
        result.found ? result.path.length : "N/A";

    executionTimeDisplay.textContent =
        executionTime.toFixed(2) + " ms";
}

function updateAlgorithmInfo(algorithm) {

    const information = {

        bfs: {
            name: "Breadth-First Search (BFS)",
            description: "BFS explores the grid level by level using a queue. It finds the shortest path in an unweighted graph.",
            time: "O(V + E)",
            space: "O(V)",
            shortest: "Yes, for unweighted graphs",
            negative: "No"
        },

        dfs: {
            name: "Depth-First Search (DFS)",
            description: "DFS explores as far as possible along one branch before backtracking. It uses a stack to explore nodes.",
            time: "O(V + E)",
            space: "O(V)",
            shortest: "No",
            negative: "No"
        },

        dijkstra: {
            name: "Dijkstra's Algorithm",
            description: "Dijkstra finds the shortest path by repeatedly exploring the node with the smallest known distance. It supports non-negative edge weights.",
            time: "O((V + E) log V)",
            space: "O(V)",
            shortest: "Yes, for non-negative weights",
            negative: "No"
        },

        bellmanFord: {
            name: "Bellman-Ford Algorithm",
            description: "Bellman-Ford repeatedly relaxes all graph edges. It supports negative edge weights and can detect negative-weight cycles.",
            time: "O(V × E)",
            space: "O(V + E)",
            shortest: "Yes, if no reachable negative cycle affects the destination",
            negative: "Yes"
        }
    };

    const info = information[algorithm];

    if (!info) return;

    algorithmName.textContent = info.name;
    algorithmDescription.textContent = info.description;
    timeComplexity.textContent = info.time;
    spaceComplexity.textContent = info.space;
    shortestPath.textContent = info.shortest;
    negativeWeights.textContent = info.negative;
}

// Visualize BFS
async function visualizeBFS() {

    // Disable algorithm buttons during animation
    bfsButton.disabled = true;
    dfsButton.disabled = true;
    dijkstraButton.disabled = true;
    bellmanFordButton.disabled = true;

    // Enable Stop button
    stopRequested = false;
    stopButton.disabled = false;

    // Get start and end nodes
    const startNode = gridNodes[START_NODE.row][START_NODE.col];
    const endNode = gridNodes[END_NODE.row][END_NODE.col];

    resetGrid();

    // Run BFS
    // Measure algorithm execution time
    const startTime = performance.now();

    const result = bfs(gridNodes, startNode, endNode);

    const endTime = performance.now();

    // Update statistics
    updateStatistics(result, endTime - startTime);

    // Animate visited nodes
    for (const node of result.visitedNodes) {
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("visited");
        }

        await sleep(animationSpeed);
    }

    // Animate shortest path
    for (const node of result.path) {
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("path");
        }

        await sleep(animationSpeed);
    }

    // Enable algorithm buttons again
    bfsButton.disabled = false;
    dfsButton.disabled = false;
    dijkstraButton.disabled = false;
    bellmanFordButton.disabled = false;

    // Disable Stop button
    stopButton.disabled = true;

    console.log("BFS Completed!");
}

// Button click event
bfsButton.addEventListener("click", function() {
    updateAlgorithmInfo("bfs");
    visualizeBFS();
});

// Access DFS button
const dfsButton = document.getElementById("visualize-dfs");

// Visualize DFS
async function visualizeDFS() {

    // Disable algorithm buttons during animation
    bfsButton.disabled = true;
    dfsButton.disabled = true;
    dijkstraButton.disabled = true;
    bellmanFordButton.disabled = true;

    stopRequested = false;
    stopButton.disabled = false;

    // Get start and end nodes
    const startNode = gridNodes[START_NODE.row][START_NODE.col];
    const endNode = gridNodes[END_NODE.row][END_NODE.col];

    // Clear previous visualization
    resetGrid();

    // Run DFS
    // Measure algorithm execution time
    const startTime = performance.now();

    const result = dfs(gridNodes, startNode, endNode);

    const endTime = performance.now();

    // Update statistics
    updateStatistics(result, endTime - startTime);

    // Animate visited nodes
    for (const node of result.visitedNodes) {
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("visited");
        }

        await sleep(animationSpeed);
    }

    // Animate DFS path
    for (const node of result.path) {
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("path");
        }

        await sleep(animationSpeed);
    }

    // Enable algorithm buttons again
    bfsButton.disabled = false;
    dfsButton.disabled = false;
    dijkstraButton.disabled = false;
    bellmanFordButton.disabled = false;

    stopButton.disabled = true;

    console.log("DFS Completed!");
}

// DFS button click event
dfsButton.addEventListener("click", function() {
    updateAlgorithmInfo("dfs");
    visualizeDFS();
});

const pq = new PriorityQueue();

pq.enqueue("A", 12);
pq.enqueue("B", 5);
pq.enqueue("C", 8);
pq.enqueue("D", 3);

console.log(pq.dequeue());
console.log(pq.dequeue());
console.log(pq.dequeue());
console.log(pq.dequeue());

// Access Dijkstra button
const dijkstraButton = document.getElementById("visualize-dijkstra");

// Visualize Dijkstra
async function visualizeDijkstra() {

    // Disable algorithm buttons during animation
    bfsButton.disabled = true;
    dfsButton.disabled = true;
    dijkstraButton.disabled = true;
    bellmanFordButton.disabled = true;

    stopRequested = false;
    stopButton.disabled = false;

    // Get start and end nodes
    const startNode = gridNodes[START_NODE.row][START_NODE.col];
    const endNode = gridNodes[END_NODE.row][END_NODE.col];

    // Clear previous visualization
    resetGrid();

    // Run Dijkstra
    // Measure algorithm execution time
    const startTime = performance.now();

    const result = dijkstra(gridNodes, startNode, endNode);

    const endTime = performance.now();

    // Update statistics
    updateStatistics(result, endTime - startTime);

    // Animate visited nodes
    for (const node of result.visitedNodes) {
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("visited");
        }

        await sleep(animationSpeed);
    }

    // Animate shortest path
    for (const node of result.path) {
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("path");
        }

        await sleep(animationSpeed);
    }

    // Enable algorithm buttons again
    bfsButton.disabled = false;
    dfsButton.disabled = false;
    dijkstraButton.disabled = false;
    bellmanFordButton.disabled = false;

    stopButton.disabled = true; 

    console.log("Dijkstra Completed!");
    console.log("Total Distance:", result.distance);
}

// Dijkstra button click event
dijkstraButton.addEventListener("click", function() {
    updateAlgorithmInfo("dijkstra");
    visualizeDijkstra();
});

async function visualizeBellmanFord() {

    // Disable all buttons while the algorithm runs
    bfsButton.disabled = true;
    dfsButton.disabled = true;
    dijkstraButton.disabled = true;
    bellmanFordButton.disabled = true;

    stopRequested = false;
    stopButton.disabled = false;

    // Get starting and ending nodes
    const startNode = gridNodes[START_NODE.row][START_NODE.col];
    const endNode = gridNodes[END_NODE.row][END_NODE.col];

    // Clear previous visualization
    resetGrid();

    // Run Bellman-Ford
    // Measure algorithm execution time
    const startTime = performance.now();

    const result = bellmanFord(gridNodes, startNode, endNode);

    const endTime = performance.now();

    // Update statistics
    updateStatistics(result, endTime - startTime);

    // Animate visited nodes
    for (const node of result.visitedNodes) {
        
        if (stopRequested) {
            break;
        }

        if (
            !node.classList.contains("start") &&
            !node.classList.contains("end")
        ) {
            node.classList.add("visited");
        }

        await sleep(animationSpeed);
    }

    // Check for negative cycle
    if (result.negativeCycle) {

        console.log("Negative Cycle Detected!");
        console.log("A shortest path does not exist.");

    } else if (result.found) {

        // Animate shortest path
        for (const node of result.path) {

            if (stopRequested) {
                break;
            }

            if (
                !node.classList.contains("start") &&
                !node.classList.contains("end")
            ) {
                node.classList.add("path");
            }

            await sleep(animationSpeed);
        }

        console.log("Bellman-Ford Completed!");
        console.log("Total Distance:", result.distance);

    } else {

        console.log("No Path Found!");
    }

    // Enable all buttons again
    bfsButton.disabled = false;
    dfsButton.disabled = false;
    dijkstraButton.disabled = false;
    bellmanFordButton.disabled = false;

    stopButton.disabled = true;
}

// Connect button to function
bellmanFordButton.addEventListener("click", function() {
    updateAlgorithmInfo("bellmanFord");
    visualizeBellmanFord();
});

// Clear Path button
clearPathButton.addEventListener("click", function() {
    resetGrid();
});

// Clear Board button
clearBoardButton.addEventListener("click", function() {
    clearBoard();
});

// Generate Random Maze button
generateMazeButton.addEventListener("click", function() {
    generateRandomMaze();
});

// Change node placement mode
function setPlacementMode(mode) {

    placementMode = mode;

    wallModeButton.classList.toggle("active", mode === "wall");
    weightedModeButton.classList.toggle("active", mode === "weighted");
    negativeModeButton.classList.toggle("active", mode === "negative");

}

// Mode button event listeners
wallModeButton.addEventListener("click", function() {
    setPlacementMode("wall");
});

weightedModeButton.addEventListener("click", function() {
    setPlacementMode("weighted");
});

negativeModeButton.addEventListener("click", function() {
    setPlacementMode("negative");
});