// Articulation point in graph
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an undirected graph with V vertices and adjacency list adj. Find all the vertices removing which (and edges through it) would increase the number of connected components in the graph. The graph may be initially disconnected.. Return the vertices in ascending order. If there are no such vertices then returns a list containing -1.



// Note: Indexing is zero-based i.e nodes numbering from (0 to V-1). There might be loops present in the graph.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-kfpw3bZG


// Input: V = 7, adj=[[1,2,3], [0], [0,3,4,5], [2,0], [2,6], [2,6], [4,5]] 

// Output: [0, 2]

// Explanation: If we remove node 0 or node 2, the graph will be divided into 2 or more components.

https://static.takeuforward.org/content/ProblemSetter-xysZGNeR



// Input: V = 5, adj=[[1], [0,4], [3,4], [2,4], [1,2,3]] 

// Output: [1, 4]

// Explanation: If we remove either node 1 or node 4, the graph breaks into multiple components.

// Input: V = 3, adj=[[1,2], [0,2], [0,1]]

// Output:
// [1, 2]
// [1]
// [2. 3]
// [-1]

// Submit
// Constraints:
// E= Number of Edges
// 1 ≤ V, E ≤ 104

// Hint 1
// Perform DFS traversal, tracking discovery time (disc[]) and lowest reachable vertex (low[]) for each node.

// Hint 2
// A vertex u is an articulation point if, It is the root of DFS and has two or more independent children. It is not the root, but some subtree cannot reach an ancestor (i.e., low[v] ≥ disc[u]).



https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Articulation%20point%20in%20graph/last1.drawio.png-WPPw1pDm
https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Articulation%20point%20in%20graph/last.drawio.png-zuXL7Ejq




class Solution {
    constructor() {
        // To store the current time during traversal
        this.timer = 1;
    }

    /* Helper function to make DFS calls while 
    identifying articulation points */
    dfs(node, parent, vis, tin, low, mark, adj) {
        // Mark the node as visited
        vis[node] = true;

        /* Time of insertion and the lowest time of 
        insert for node will be the current time */
        tin[node] = low[node] = this.timer;

        // Increment the timer
        this.timer++;

        // To count the number of children of the node
        let child = 0;

        // Traverse all its neighbor
        for (let it of adj[node]) {

            // Skip the parent
            if (it === parent) continue;

            // If a neighbor is not visited
            if (!vis[it]) {

                // Make a recursive DFS call
                this.dfs(it, node, vis, tin, low, mark, adj);

                /* Once the recursive DFS call returns, upate
                the lowest time of insertion for the node */
                low[node] = Math.min(low[node], low[it]);

                /* If the lowest time of insertion of the node is 
                found to be greater than the time of insertion 
                of the neighbor and it is node the starting node */
                if (low[it] >= tin[node] && parent !== -1) {

                    // Mark the node as an articulation point
                    mark[node] = true;
                }

                // Increment the child counter
                child++;
            }

            // Else if the neighbor is already visited
            else {

                // Update the lowest time of insertion of the node
                low[node] = Math.min(low[node], tin[it]);
            }
        }

        /* If the node is not a starting node 
        and has more than one child */
        if (child > 1 && parent === -1) {

            // Mark the node as an articulation point
            mark[node] = true;
        }
    }

    /* Function to determine the articulation 
    points in the given graph */
    articulationPoints(n, adj) {
        // Visited array 
        let vis = new Array(n).fill(false);

        // To store the time of insertion(discovery time) of nodes
        let tin = new Array(n).fill(0);

        // To store the lowest time of insert of the nodes
        let low = new Array(n).fill(0);

        // To mark if a node is an articulation point
        let mark = new Array(n).fill(false);

        // Start DFS traversal of the graph
        for (let i = 0; i < n; i++) {

            // If a node is not visited
            if (!vis[i]) {

                // Perform DFS starting from that node
                this.dfs(i, -1, vis, tin, low, mark, adj);
            }
        }

        // To store the nodes that are articulation point
        let ans = [];

        // Traverse all nodes 
        for (let i = 0; i < n; i++) {

            // If the node is marked as an articulation point
            if (mark[i]) {
                // Add it to the result
                ans.push(i);
            }
        }

        // If there are no articulation points, return -1
        if (ans.length === 0) return [-1];

        // Return the result
        return ans;
    }
}

// Main
const V = 7;
// Converting graph in adjacency list
const adj = [
    [1, 2, 3],
    [0],
    [0, 3, 4, 5],
    [2, 0],
    [2, 6],
    [2, 6],
    [4, 5]
];

// Creating an instance of Solution class
const obj = new Solution();

/* Function call to get all the 
articulation points in the given graph */
const nodes = obj.articulationPoints(V, adj);

// Output
for (const node of nodes) {
    console.log(node);
}



// Complexity Analysis:
// Time Complexity: O(V+E) (where E represents the number of edges in the graph)
// A DFS traversal is performed which takes O(V+E) time.

// Space Complexity: O(V) The algorithm uses two arrays to store the discovery time, lowest time of insertion taking O(V) space. A visited array is used taking O(V) space and an array is used to mark the nodes as articulation points taking O(V) space.

