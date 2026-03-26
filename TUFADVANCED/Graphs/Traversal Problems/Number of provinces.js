// Number of provinces
// 100
// Hard
// Companies
// Given an undirected graph with V vertices. Two vertices u and v belong to a single province if there is a path from u to v or v to u. Find the number of provinces. The graph is given as an n x n matrix adj where adj[i][j] = 1 if the ith city and the jth city are directly connected, and adj[i][j] = 0 otherwise.



// A province is a group of directly or indirectly connected cities and no other cities outside of the group.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-WdAmb0xn

// Input: adj=[ [1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1] ]

// Output: 2

// Explanation:In this graph, there are two provinces: [1, 4] and [2, 3]. City 1 and city 4 have a path between them, and city 2 and city 3 also have a path between them. There is no path between any city in province 1 and any city in province 2.

// Input: adj= [ [1, 0, 1], [0, 1, 0], [1, 0, 1] ]

// Output: 2

// Explanation: The graph clearly has 2 Provinces [1,3] and [2]. As city 1 and city 3 has a path between them they belong to a single province. City 2 has no path to city 1 or city 3 hence it belongs to another province.

// Input: adj= [ [1, 1], [1, 1] ]

// Output:
// 2
// 1
// 3
// 4

// Submit
// Constraints:
//   1 <= V <= 300
//   V == adj.length
//   V == adj[i].length
//   adj[i][j] is 1 or 0.
//   adj[i][i] == 1
//   a[i][j] == adj[j][i]

// Similar Prob
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/1.png-LYERJbh6
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/2.png-F6_MBEA8
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/3.png-o_hIfIxQ
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/4.png-zrFF09a3
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/5.png-2qUwAbOo
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/6.png-KIB9TdeN
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/7.png-xo1adYOV
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/8.png-JP5MDdlb
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20provinces/9.png-cxD57Di7








class Solution {
    // Function for BFS traversal
    bfs(node, adjLs, vis) {
        
        // Mark the node as visited
        vis[node] = 1;
        
        // Queue required for BFS traversal
        let q = [];
        
        // To start traversal from node
        q.push(node); 
        
        // Keep on traversing till 
        // the queue is not empty
        while (q.length !== 0) {
            // Get the node
            let i = q.shift();
            
            // Traverse its unvisited neighbours
            for (let adjNodes of adjLs[i]) {
                
                if (vis[adjNodes] !== 1) {
                    
                    // Mark the node as visited
                    vis[adjNodes] = 1;
                    
                    // Add the node to queue
                    q.push(adjNodes);
                }
            }
        }
    }

    // Function for DFS traversal  
    dfs(node, adjLs, vis) {
        
        // Mark the node as visited
        vis[node] = 1; 
        
        // Traverse its unvisited neighbours
        for (let it of adjLs[node]) {
            
            if (!vis[it]) {
                // Recursively perform DFS
                this.dfs(it, adjLs, vis); 
            }
        }
    }
    
    // Function to find the number of
    // provinces in the given graph
    numProvinces(adj) {
        
        // Variable to store number of nodes
        let V = adj.length;
        
        // To store adjacency list
        let adjLs = new Array(V).fill().map(() => []);
        
        // Convert adjacency matrix to adjacency list
        for (let i = 0; i < V; i++) {
            for (let j = 0; j < V; j++) {
                // self nodes are not considered
                if (adj[i][j] === 1 && i !== j) {
                    adjLs[i].push(j);
                    adjLs[j].push(i);
                }
            }
        }
        
        // Visited array
        let vis = new Array(V).fill(0);
        
        // Variable to store number of provinces
        let cnt = 0;
        
        // Start Traversal
        for (let i = 0; i < V; i++) {
            // If the node is not visited
            if (!vis[i]) {
                // Increment counter
                cnt++;
                
                // Start traversal from current node
                this.bfs(i, adjLs, vis);
                //this.dfs(i, adjLs, vis);
            }
        }
        
        // Return the count
        return cnt;
    }
}

// Main function to test the solution
let adj = [
    [1, 0, 0, 1],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [1, 0, 0, 1]
];

// Creating an instance of Solution class
let sol = new Solution();

// Function call to find the provinces in the given graph
let ans = sol.numProvinces(adj);

console.log("The number of provinces in the given graph is:", ans);




// Complexity Analysis:
// Time Complexity: O(V + E) (where V denotes the number of nodes, E denotes the number of edges)

// Converting adjacency matrix to list takes O(V2) time (equivalent to O(E)).
// Considering overall, all the nodes are visited through traversal techniques which takes O(V+ E) time.
// Space Complexity: O(V + E)

// Storing the adjacency list takes O(E) space.
// Any traversal technique takes O(V) extra space.