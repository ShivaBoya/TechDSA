// Bellman ford algorithm
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a weighted and directed graph of V vertices and E edges. An edge is represented as [ai, bi, wi], meaning there is a directed edge from ai to bi having weight wi. Find the shortest distance of all the vertices from the source vertex S. If a vertex can't be reached from the S then mark the distance as 109.



// If the graph contains a negative cycle then return -1 in a list.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-B14DtTpA


// Input : V = 6, Edges = [[3, 2, 6], [5, 3, 1], [0, 1, 5], [1, 5, -3], [1, 2, -2], [3, 4, -2], [2, 4, 3]], S = 0

// Output: 0 5 3 3 1 2

// Explanation:

// For node 1, shortest path is 0->1 (distance=5).

// For node 2, shortest path is 0->1->2 (distance=3)

// For node 3, shortest path is 0->1->5->3 (distance=3)

// For node 4, shortest path is 0->1->5->3->4 (distance=1)

// For node 5, shortest path is 0->1->5 (distance=2)

// Input : V = 2, Edges = [[0,1,9]], S = 0

// Output: 0 9

// Explanation: For node 1, the shortest path is 0->1 (distance=9)

// Input: V=3, Edges = [[0,1,5],[1,0,3],[1,2,-1],[2,0,1]], S = 2

// Output:
// 1 6 0
// 0 6 1
// 1 5 0
// 1 1 0

// Submit
// Constraints:
// 1 ≤ V ≤ 500
// 1 ≤ E ≤ V*(V-1)
// -1000 ≤ edges[i][3] ≤ 1000
// 0 ≤ S < V

// Similar Problems

// Hint 1
// If any distance further decreases on the Vth iteration, a negative weight cycle exists, so return -1. Return the dist[] array with distances for all vertices, replacing unreachable nodes with 10^9.

// Hint 2
// Initialize a dist[] array with infinity (10^9) for all vertices except dist[S] = 0. Relax all edges V-1 times (since the shortest path in a graph with V nodes requires at most V-1 edges).




https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Bellman%20ford%20algorithm/-AAlGkJ7E


class Solution {

    /* Function to implement 
    Bellman Ford Algorithm */
    bellman_ford(V, edges, S) {
        
        // To store the distance
        let dist = new Array(V).fill(1e9);
        
        // Distance of source from itself is zero
        dist[S] = 0;
        
        // Repeat for V-1 times
        for (let i = 0; i < V-1; i++) {
            
            // Iterate on all the edges
            for (let it of edges) {
                
                let u = it[0]; // node 1
                let v = it[1]; // node 2
                let wt = it[2]; // edge weight
                
                // Edge relaxation
                if (dist[u] != 1e9 && dist[u] + wt < dist[v]) {
                       
                    // Updating the known distance
                    dist[v] = dist[u] + wt;
                }
            }
        }
        
        /* An extra relaxation to check if the 
        graph consists of a negative cycle */
        for (let it of edges) {
            
            let u = it[0]; // node 1
            let v = it[1]; // node 2
            let wt = it[2]; // edge weight
            
            /* If edge relaxation is possible, 
            negative cycle exists */
            if (dist[u] != 1e9 && dist[u] + wt < dist[v]) {
                   
                // Return [-1]
                return [-1];
            }
        }
        
        // Return the computed result
        return dist;
    }
}

// Main function
let V = 6, S = 0;
let edges = [
    [3, 2, 6], [5, 3, 1], 
    [0, 1, 5], [1, 5, -3], 
    [1, 2, -2], [3, 4, -2], 
    [2, 4, 3]
];

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to implement 
Bellman Ford Algorithm */
let ans = sol.bellman_ford(V, edges, S);

// Output
if (ans.length === 1 && ans[0] === -1)
    console.log("The graph contains negative cycle.");
else {
    console.log("The shortest distance from source is: ", ans.join(" "));
}


// Complexity Analysis:
// Time Complexity: O(V*E)
// All the E edges are relaxed for a total of V-1 times. And an extra iteration is performed to detect negative cycle, making the algorithm take O(V*E) time.

// Space Complexity: O(V)
// The distance array takes O(V) time.