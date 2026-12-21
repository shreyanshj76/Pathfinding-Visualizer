# Pathfinding Visualizer using HTML, CSS and JavaScript

A web-based interactive Pathfinding Visualizer that helps users understand how different pathfinding algorithms explore a grid and find routes between a starting point and a destination.

The project provides a visual representation of algorithm execution, making it easier to understand concepts such as graph traversal, shortest paths, weighted nodes, and negative weights.

## Features

- Interactive grid with movable Start and End nodes.
- Draw and erase walls.
- Place weighted nodes and negative-weight nodes.
- Visualize four pathfinding algorithms: BFS, DFS, Dijkstra's Algorithm, and Bellman-Ford Algorithm.
- Adjustable animation speed.
- Stop an ongoing visualization.
- Generate random mazes.
- Clear the current path or reset the entire board.
- Live statistics, including:
  - Path Found
  - Total Distance
  - Nodes Visited
  - Path Length
  - Execution Time
- Algorithm information panel displaying descriptions, time complexity, space complexity, shortest-path guarantees, and negative-weight support.
- Responsive layout for smaller screens.

## Algorithms Implemented

### 1. Breadth-First Search (BFS)
- Explores nodes level by level.
- Finds the shortest path in an unweighted graph.
- Time Complexity: O(V + E)
- Space Complexity: O(V)

### 2. Depth-First Search (DFS)
- Explores as far as possible along one branch before backtracking.
- Does not guarantee the shortest path.
- Time Complexity: O(V + E)
- Space Complexity: O(V)

### 3. Dijkstra's Algorithm
- Finds the shortest path in graphs with non-negative edge weights.
- Uses a Priority Queue to efficiently select the next node.
- Time Complexity: O((V + E) log V) with a binary heap.
- Space Complexity: O(V + E)

### 4. Bellman-Ford Algorithm
- Finds shortest paths in graphs with positive and negative edge weights.
- Detects reachable negative-weight cycles.
- Time Complexity: O(V × E)
- Space Complexity: O(V)

## Technologies Used

- **HTML5** – Structure of the web application.
- **CSS3** – Styling, layout, animations, and responsive design.
- **JavaScript (ES6+)** – Implementation of pathfinding algorithms, grid interactions, and visualization logic.
- **Git & GitHub** – Version control and project hosting.

## Installation and Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/shreyanshj76/Pathfinding-Visualizer.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Pathfinding-Visualizer
   ```

3. Open `index.html` in your web browser.

4. Select a pathfinding algorithm (BFS, DFS, Dijkstra, or Bellman-Ford).

5. Click the visualization button to see the algorithm in action.

6. Experiment with walls, weighted nodes, negative-weight nodes, and different grid configurations.

## Screenshots

### Main Interface
![Pathfinding Visualizer Main Interface](screenshots/main-interface.png)

### Algorithm Visualization
![Pathfinding Algorithm Visualization](screenshots/algorithm-visualization.png)

## Future Improvements

- Implement A* Search and Bidirectional BFS.
- Add support for diagonal movement.
- Allow users to customize grid dimensions.
- Add more maze generation algorithms.
- Improve visualization performance for larger grids.