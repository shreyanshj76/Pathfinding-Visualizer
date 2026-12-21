
function bfs(gridNodes, startNode, endNode) {

    // Queue for BFS
    const queue = [];

    // Store visited nodes
    const visited = new Set();

    // Store parent of each node
    const parent = new Map();

    // Add starting node
    queue.push(startNode);

    visited.add(startNode);

    // Four possible directions
    const directions = [
        [-1, 0],  // Up
        [0, 1],   // Right
        [1, 0],   // Down
        [0, -1]   // Left
    ];

    // BFS traversal
    while (queue.length > 0) {

        const currentNode = queue.shift();

        // Destination found
        if (currentNode === endNode) {
            break;
        }

        const row = Number(currentNode.dataset.row);
        const col = Number(currentNode.dataset.col);

        // Explore neighbours
        for (const [dr, dc] of directions) {

            const newRow = row + dr;
            const newCol = col + dc;

            // Check grid boundaries
            if (
                newRow < 0 ||
                newCol < 0 ||
                newRow >= gridNodes.length ||
                newCol >= gridNodes[0].length
            ) {
                continue;
            }

            const neighbour = gridNodes[newRow][newCol];

            // Skip walls and visited nodes
            if (
                neighbour.classList.contains("wall") ||
                visited.has(neighbour)
            ) {
                continue;
            }

            // Mark visited
            visited.add(neighbour);

            // Store parent
            parent.set(neighbour, currentNode);

            // Add to queue
            queue.push(neighbour);
        }
    }

    const found = visited.has(endNode);

    let path = [];

    if (found) {
        path = reconstructPath(parent, startNode, endNode);
    }

    return {
        visitedNodes: Array.from(visited),
        path: path,
        found: found
    };
}

function reconstructPath(parent, startNode, endNode) {

    const path = [];

    // Start from the ending node
    let currentNode = endNode;

    // Travel backwards until we reach the start
    while (currentNode !== startNode) {

        path.push(currentNode);

        currentNode = parent.get(currentNode);

        // No path exists
        if (!currentNode) {
            return [];
        }
    }

    // Include the starting node
    path.push(startNode);

    // Reverse to get start-to-end order
    path.reverse();

    return path;
}

function dfs(gridNodes, startNode, endNode) {

    // Stack for DFS
    const stack = [];

    // Store visited nodes
    const visited = new Set();

    // Store parent of each node
    const parent = new Map();

    // Add starting node
    stack.push(startNode);
    visited.add(startNode);

    // Four possible directions
    const directions = [
        [-1, 0],  // Up
        [0, 1],   // Right
        [1, 0],   // Down
        [0, -1]   // Left
    ];

    // DFS traversal
    while (stack.length > 0) {

        const currentNode = stack.pop();

        // Destination found
        if (currentNode === endNode) {
            break;
        }

        const row = Number(currentNode.dataset.row);
        const col = Number(currentNode.dataset.col);

        // Explore neighbours
        for (const [dr, dc] of directions) {

            const newRow = row + dr;
            const newCol = col + dc;

            // Check grid boundaries
            if (
                newRow < 0 ||
                newCol < 0 ||
                newRow >= gridNodes.length ||
                newCol >= gridNodes[0].length
            ) {
                continue;
            }

            const neighbour = gridNodes[newRow][newCol];

            // Skip walls and visited nodes
            if (
                neighbour.classList.contains("wall") ||
                visited.has(neighbour)
            ) {
                continue;
            }

            // Mark visited
            visited.add(neighbour);

            // Store parent
            parent.set(neighbour, currentNode);

            // Add to stack
            stack.push(neighbour);
        }
    }

    const found = visited.has(endNode);

    let path = [];

    if (found) {
        path = reconstructPath(parent, startNode, endNode);
    }

    return {
        visitedNodes: Array.from(visited),
        path: path,
        found: found
    };
}

class PriorityQueue {

    constructor() {
        this.items = [];
    }

    // Add an element
    enqueue(node, priority) {

        this.items.push({ node, priority });

        // Sort by priority (smallest first)
        this.items.sort((a, b) => a.priority - b.priority);
    }

    // Remove the element with the smallest priority
    dequeue() {
        return this.items.shift();
    }

    // Check if queue is empty
    isEmpty() {
        return this.items.length === 0;
    }
}

function dijkstra(gridNodes, startNode, endNode) {

    // Priority Queue
    const pq = new PriorityQueue();

    // Store shortest distances
    const distances = new Map();

    // Store parent of each node
    const parent = new Map();

    // Store visited nodes
    const visited = new Set();

    // Initialize all distances to infinity
    for (const row of gridNodes) {

        for (const node of row) {

            distances.set(node, Infinity);

        }
    }

    // Starting node has distance 0
    distances.set(startNode, 0);

    // Add starting node
    pq.enqueue(startNode, 0);

    // Four possible directions
    const directions = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // Dijkstra traversal
    while (!pq.isEmpty()) {

        const current = pq.dequeue();

        const currentNode = current.node;
        const currentDistance = current.priority;

        // Skip already visited nodes
        if (visited.has(currentNode)) {
            continue;
        }

        // Mark as visited
        visited.add(currentNode);

        // Destination found
        if (currentNode === endNode) {
            break;
        }

        const row = Number(currentNode.dataset.row);
        const col = Number(currentNode.dataset.col);

        // Explore neighbours
        for (const [dr, dc] of directions) {

            const newRow = row + dr;
            const newCol = col + dc;

            // Check grid boundaries
            if (
                newRow < 0 ||
                newCol < 0 ||
                newRow >= gridNodes.length ||
                newCol >= gridNodes[0].length
            ) {
                continue;
            }

            const neighbour = gridNodes[newRow][newCol];

            // Skip walls and visited nodes
            if (
                neighbour.classList.contains("wall") ||
                visited.has(neighbour)
            ) {
                continue;
            }

            // Determine movement cost
            const movementCost =
                neighbour.classList.contains("weighted") ? 5 : 1;

            // Calculate new distance
            const newDistance = currentDistance + movementCost;

            // Update if a shorter route is found
            if (newDistance < distances.get(neighbour)) {

                distances.set(neighbour, newDistance);

                parent.set(neighbour, currentNode);

                pq.enqueue(neighbour, newDistance);
            }
        }
    }

    const found = visited.has(endNode);

    let path = [];

    if (found) {
        path = reconstructPath(parent, startNode, endNode);
    }

    return {
        visitedNodes: Array.from(visited),
        path: path,
        found: found,
        distance: distances.get(endNode)
    };
}

function bellmanFord(gridNodes, startNode, endNode) {

    const distances = new Map();
    const parent = new Map();
    const edges = [];

    const visited = new Set();

    // Four possible directions
    const directions = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    const rows = gridNodes.length;
    const cols = gridNodes[0].length;

    // Initialize distances
    for (const row of gridNodes) {
        for (const node of row) {
            distances.set(node, Infinity);
        }
    }

    distances.set(startNode, 0);

    // Build the graph edges
    for (let row = 0; row < rows; row++) {

        for (let col = 0; col < cols; col++) {

            const currentNode = gridNodes[row][col];

            if (currentNode.classList.contains("wall")) {
                continue;
            }

            for (const [dr, dc] of directions) {

                const newRow = row + dr;
                const newCol = col + dc;

                if (
                    newRow < 0 ||
                    newCol < 0 ||
                    newRow >= rows ||
                    newCol >= cols
                ) {
                    continue;
                }

                const neighbour = gridNodes[newRow][newCol];

                if (neighbour.classList.contains("wall")) {
                    continue;
                }

                let weight = 1;

                if (neighbour.classList.contains("weighted")) {
                    weight = 5;
                }

                else if (neighbour.classList.contains("negative")) {
                    weight = -3;
                }

                edges.push({
                    from: currentNode,
                    to: neighbour,
                    weight: weight
                });
            }
        }
    }

    // Bellman-Ford relaxation
    for (let i = 0; i < rows * cols - 1; i++) {

        let updated = false;

        for (const edge of edges) {

            const { from, to, weight } = edge;

            const currentDistance = distances.get(from);

            if (currentDistance === Infinity) {
                continue;
            }

            visited.add(from);
            visited.add(to);

            const newDistance = currentDistance + weight;

            if (newDistance < distances.get(to)) {

                distances.set(to, newDistance);

                parent.set(to, from);

                updated = true;
            }
        }

        // Stop if no distances changed
        if (!updated) {
            break;
        }
    }

    // Check for negative-weight cycles
    let negativeCycle = false;

    for (const edge of edges) {

        const { from, to, weight } = edge;

        if (
            distances.get(from) !== Infinity &&
            distances.get(from) + weight < distances.get(to)
        ) {
            negativeCycle = true;
            break;
        }
    }

    const found =
        !negativeCycle &&
        distances.get(endNode) !== Infinity;

    let path = [];

    if (found) {
        path = reconstructPath(parent, startNode, endNode);
    }

    return {
        visitedNodes: Array.from(visited),
        path: path,
        found: found,
        distance: negativeCycle ? null : distances.get(endNode),
        negativeCycle: negativeCycle
    };
}