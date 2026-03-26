// Bridges in graph
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an undirected connected Graph with V vertices (Numbered from 0 to V-1) and E edges. An edge is represented [ai, bi] denoting that there is an edge from vertex ai to bi . An edge is called a bridge if its removal makes some vertex unable to reach another vertex.



// Return all bridges in the graph in any order.


// Examples:



https://static.takeuforward.org/content/ProblemSetter-R_WVxKam
// Input: V = 4, E = [ [0,1],[1,2],[2,0],[1,3] ]

// Output: [ [1, 3] ]

// Explanation: The edge [1, 3] is the critical edge because if we remove the edge the graph will be divided into 2 components.


https://static.takeuforward.org/content/ProblemSetter-6UM08WAP


// Input: V = 3, E = [[0,1],[1,2],[2,0]]

// Result: []

// Explanation: There no bridges in the graph.

// Input: V = 2, E = [[0,1]]

// Output:
// [[0,1]]
// [ ]

// Submit
// Constraints:
// 2 <= V, E <= 104
// 0 <= ai, bi <= V - 1

// Hint 1
// Perform a DFS traversal, tracking discovery time (disc[]) and lowest reachable vertex (low[]) for each node.

// Hint 2
// If low[v] > disc[u] for an edge (u, v), it means there is no alternative path to reach u from v, making (u, v) a bridge. If low[v] > disc[u], it means v cannot reach back to u without (u, v), confirming a bridge.



https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Bridges%20in%20graph/-i3F60FGM



class Solution {
    constructor() {
        this.timer = 1;
    }

    /* Helper function to make DFS calls while 
    checking for bridges in the graph */
    dfs(node, parent, vis, adj, tin, low, bridges) {
        // Mark the node as visited
        vis[node] = 1;

        /* Time of insertion and the lowest time of 
        insert for node will be the current time */
        tin[node] = low[node] = this.timer;

        // Increment the current time
        this.timer++;

        // Traverse all its neighbors
        for (let it of adj[node]) {
            // Skip the parent
            if (it === parent) continue;

            // If a neighbor is not visited
            if (vis[it] === 0) {
                // Make a recursive DFS call
                this.dfs(it, node, vis, adj, tin, low, bridges);

                /* Once the recursive DFS call returns, update 
                the lowest time of insertion for the node */
                low[node] = Math.min(low[it], low[node]);

                /* If the lowest time of insertion of the 
                node is found to be greater than the time 
                of insertion of the neighbor */
                if (low[it] > tin[node]) {
                    // The edge represents a bridge
                    bridges.push([it, node]);
                }
            } else {
                // Update the lowest time of insertion of the node
                low[node] = Math.min(low[node], tin[it]);
            }
        }
    }

    // Function to identify the bridges in a graph
    criticalConnections(n, connections) {
        // Adjacency list
        const adj = new Array(n).fill(0).map(() => []);

        // Add all the edges to the adjacency list
        for (let [u, v] of connections) {
            adj[u].push(v);
            adj[v].push(u);
        }

        // Visited array
        const vis = new Array(n).fill(0);

        // To store the time of insertion (discovery time) of nodes
        const tin = new Array(n).fill(0);

        // To store the lowest time of insert of the nodes
        const low = new Array(n).fill(0);

        // To store the bridges of the graph
        const bridges = [];

        // Start a DFS traversal from node 0 with its parent as -1
        this.dfs(0, -1, vis, adj, tin, low, bridges);

        // Return the computed result
        return bridges;
    }
}

// Main function
(() => {
    const V = 4;
    const E = [
        [0, 1],
        [1, 2],
        [2, 0],
        [1, 3]
    ];

    // Creating an instance of Solution class
    const obj = new Solution();

    // Function call to identify the bridges in a graph
    const ans = obj.criticalConnections(V, E);

    console.log("The critical connections in the given graph are:");
    for (let [u, v] of ans) {
        console.log(u, v);
    }
})();



// Complexity Analysis:
// Time Complexity: O(V+E) (where E represents the number of edges in the graph)
// A DFS traversal is performed which takes O(V+E) time.

// Space Complexity: O(V) The algorithm uses two arrays to store the discovery time and lowest time of insertion taking O(V) space. The list of bridges returned will take O(E) space in worst-case when all the edges are bridges in the graph.



