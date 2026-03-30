const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Graph
const graph = {
    A: ['B', 'C'],
    B: ['D',],
    C: ['E'],
    D: [],
    E: []
};

// BFS
function bfs(start, goal) {
    let queue = [[start]];
    let visited = new Set();

    while (queue.length > 0) {
        let path = queue.shift();
        let node = path[path.length - 1];

        if (node === goal) {
            return path;
        }

        if (!visited.has(node)) {
            visited.add(node);

            for (let neighbor of graph[node] || []) {
                queue.push([...path, neighbor]);
            }
        }
    }

    return null;
}

// API
app.get('/route', (req, res) => {
    let start = req.query.start?.toUpperCase();
    let end = req.query.end?.toUpperCase();

    console.log("Request:", start, end); // DEBUG

    const path = bfs(start, end);

    res.json({
        start,
        end,
        path: path || "No path found"
    });
});

app.listen(5000, () => {
    console.log("✅ Server running at http://localhost:5000");
});