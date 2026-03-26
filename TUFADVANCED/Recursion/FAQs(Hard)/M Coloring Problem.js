// M Coloring Problem
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer M and an undirected graph with N vertices and E edges. The goal is to determine whether the graph can be coloured with a maximum of M colors so that no two of its adjacent vertices have the same colour applied to them.



// In this context, colouring a graph refers to giving each vertex a different colour. If the colouring of vertices is possible then return true, otherwise return false.


// Examples:
// Input : N = 4 , M = 3 , E = 5 , Edges = [ (0, 1) , (1, 2) , (2, 3) , (3, 0) , (0, 2) ]

// Output : true

// Explanation : Consider the three colors to be red, green, blue.

// We can color the vertex 0 with red, vertex 1 with blue, vertex 2 with green, vertex 3 with blue.

// In this way we can color graph using 3 colors at most.

https://static.takeuforward.org/content/ProblemSetter-_ztgCPdg

// Input : N = 3 , M = 2 , E = 3 , Edges = [ (0, 1) , (1, 2) , (0, 2) ]

// Output : false

// Explanation : Consider the three colors to be red, green.

// We can color the vertex 0 with red, vertex 1 with blue.

// As the vertex 2 is adjacent to both vertex 1 and 0 , so we cannot color with red and green.

// Hence as we could not color all vertex of graph we return false.
https://static.takeuforward.org/content/ProblemSetter-VJ4WwBU_


// Input : N = 5 , M = 3 , E = 6 , Edges = [ (0, 1) , (1, 2) , (0, 2) , (2,3) , (2,4) , (3,4) ]

// Output:
// false
// true

// Submit
// Constraints:
// 1 <= N <= 20
// 1 <= E <= (N*(N-1)/2)
// 1 <= M <= N

// Similar Problems

// Hint 1
// This is a variation of the graph coloring problem, which is NP-complete. Start by attempting to color each vertex one by one. For each vertex, try assigning it a color from 1 to M.

// Hint 2
// "Use an adjacency list or adjacency matrix to represent the graph. For a vertex v, a color c is valid if no vertex adjacent to v is already colored withc. This can be implemented by iterating through the neighbors of v and


https://static.takeuforward.org/premium/Recursion/FAQs%20Hard/M%20Coloring%20Problem/-9c_h-LpA

class Solution {
    // Function to check if it's safe to color the node with a given color
    isSafe(col, node, colors, adj) {
        // Check adjacent nodes
        for (let neighbor of adj[node]) {
            // If an adjacent node has the same color
            if (colors[neighbor] === col) return false;
        }
        return true; // Safe to color
    }

    // Recursive function to solve graph coloring problem
    solve(node, m, n, colors, adj) {
        // If all nodes are colored
        if (n === node) return true;
        // Try all colors from 1 to m
        for (let i = 1; i <= m; i++) {
            // Check if it is safe to color the node with color i
            if (this.isSafe(i, node, colors, adj)) {
                colors[node] = i; // Assign color i to node
                // Recursively try to color the next node
                if (this.solve(node + 1, m, n, colors, adj)) return true;
                colors[node] = 0; // Reset color if it doesn't lead to a solution
            }
        }
        return false; // No color can be assigned
    }

    // Function to check if the graph can be colored with m colors
    graphColoring(edges, m, n) {
        // Create adjacency list representation of the graph
        let adj = Array.from({ length: n }, () => []);
        // Build the graph from edges
        for (let edge of edges) {
            adj[edge[0]].push(edge[1]);
            adj[edge[1]].push(edge[0]);
        }

        let colors = new Array(n).fill(0); // Initialize all colors to 0 (uncolored)
        // Start solving from the first node
        return this.solve(0, m, n, colors, adj);
    }
}

// Example usage
const sol = new Solution();
const edges = [
    [0, 1], [0, 2], [1, 2], [1, 3]
];
const m = 3; // Number of colors
const n = 4; // Number of nodes

// Check if the graph can be colored with m colors
if (sol.graphColoring(edges, m, n)) {
    console.log("The graph can be colored with " + m + " colors.");
} else {
    console.log("The graph cannot be colored with " + m + " colors.");
}



// Complexity Analysis
// Time Complexity : O(M^N) where m is the number of colors and n is the number of nodes, since each node can be colored in m ways and there are n nodes to color.

// Space Complexity : O(N) for the colors array and O(n) for the adjacency list, resulting in O(N) total space complexity.