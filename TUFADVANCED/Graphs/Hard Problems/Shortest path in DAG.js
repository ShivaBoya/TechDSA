// Shortest path in DAG
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a Directed Acyclic Graph of N vertices from 0 to N-1 and M edges and a 2D Integer array edges, where there is a directed edge from vertex edge[i][0] to vertex edge[i][1] with a distance of edge[i][2] for all i.



// Find the shortest path from source vertex to all the vertices and if it is impossible to reach any vertex, then return -1 for that vertex. The source vertex is assumed to be 0.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-yfJ4sh6m

// Input: N = 4, M = 2 edge = [[0,1,2],[0,2,1]]



// Output: 0 2 1 -1



// Explanation:

// Shortest path from 0 to 1 is 0->1 with edge weight 2. 

// Shortest path from 0 to 2 is 0->2 with edge weight 1.

// There is no way we can reach 3, so it's -1 for 3.

// Input: N = 6, M = 7 edge = [[0,1,2],[0,4,1],[4,5,4],[4,2,2],[1,2,3],[2,3,6],[5,3,1]]



// Output: 0 2 3 6 1 5



// Explanation:

// Shortest path from 0 to 1 is 0->1 with edge weight 2. 

// Shortest path from 0 to 2 is 0->4->2 with edge weight 1+2=3.

// Shortest path from 0 to 3 is 0->4->5->3 with edge weight 1+4+1=6.

// Shortest path from 0 to 4 is 0->4 with edge weight 1.

// Shortest path from 0 to 5 is 0->4->5 with edge weight 1+4=5.

// Input: N = 3, M = 3 edge = [[0, 1, 4], [0, 2, 2], [1, 2, 5]]

// Output:
// 4 4 2
// 0 4 4
// 0 2 2
// 0 4 2

// Submit
// Constraints:
// 1 ≤ N,M ≤ 5*104
// 0 ≤ edge[i][0],edge[i][1] < N-1
// 1 ≤ edge[i][2] < 104

// Similar Problems

// Hint 1
// Since the graph is a Directed Acyclic Graph (DAG), use topological sorting to process vertices in a valid order. After sorting, relax edges following the topological order to compute shortest paths efficiently.

// Hint 2
// Unlike Dijkstra’s algorithm (which uses a priority queue), topological sorting followed by relaxation solves it in O(N + M) time. This approach works because in a DAG, edges always point forward,



https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20DAG/2.drawio.png--iHiPu-o
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20DAG/3.drawio.png-80cgdIKX
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20DAG/4.drawio.png-mVn17nZl
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20DAG/5.drawio.png-twiZ6ivn
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20DAG/6.drawio.png-bp2La4NC



class Solution {
    
    // Function to perform DFS traversal
    topoSort(node, adj, vis, st) {
                
        // Mark the node as visited 
        vis[node] = true;
        
        // Traverse all the neighbors
        for (let it of adj[node]) {
            
            // Get the node
            let v = it[0];
            
            // If not visited, recursively perform DFS.
            if (!vis[v]) {
                this.topoSort(v, adj, vis, st);
            }
        }
        
        /* Add the current node to stack 
        once all the nodes connected to it 
        have been processed */
        st.push(node);
    }
    
    /* Function to get the shortest path 
    for every node from source node 0 */
    shortestPath(N, M, edges) {
        
        // To store the graph
        let adj = Array.from({ length: N }, () => []);
        
        // Add edges to the graph
        for (let i = 0; i < M; i++) {
            let u = edges[i][0]; // node 1
            let v = edges[i][1]; // node 2
            let wt = edges[i][2]; // edge weight
            
            // Add the weighted edge 
            adj[u].push([v, wt]);
        }
        
        // Visited array
        let vis = new Array(N).fill(false);
        
        /* Stack to facilitate topological 
        sorting using DFS traversal */
        let st = [];
        
        // Get the topological ordering
        for (let i = 0; i < N; i++) {
            if (!vis[i]) {
                this.topoSort(i, adj, vis, st);
            }
        }
        
        // Distance array to store the shortest paths
        let dist = new Array(N).fill(1e9);
        
        // Distance of source node to itself is zero
        dist[0] = 0;
        
        // Until the stack is not empty
        while (st.length > 0) {
            
            // Get the node from top of stack
            let node = st.pop();
            
            // Update the distances of adjacent nodes
            for (let it of adj[node]) {
                let v = it[0]; // adjacent node
                let wt = it[1]; // edge weight
                
                /* Relaxing the edge, i.e., if a 
                shorter path is found, update its
                distance to new shorter distance*/
                if (dist[node] + wt < dist[v]) {
                    dist[v] = wt + dist[node];
                }
            }
        }
        
        /* If a node is unreachable, 
        updating its distance to -1 */
        for (let i = 0; i < N; i++) {
            if (dist[i] === 1e9) 
                dist[i] = -1;
        }
        
        // Return the result
        return dist;
    }
}

// Example usage
let N = 4, M = 2;
let edges = [
    [0, 1, 2], [0, 2, 1]
];

// Creating an instance of Solution class
let sol = new Solution();

// Function call to determine order of letters based on alien dictionary
let ans = sol.shortestPath(N, M, edges);

// Output
console.log("The shortest distance of every node from source node is:");
for (let i = 0; i < N; i++) {
    console.log(ans[i] + " ");
}



// Complexity Analysis:
// Time Complexity: O(N+M)

// Topological Sorting takes O(N+M) time.
// To relax all the vertices, each node and its adjacent nodes are traversed taking O(M) time.
// Space Complexity: O(N+M)

// Storing the graph takes O(M) space.
// The stack storing the topological ordering takes O(N) space.
// The topological sorting algorithm uses O(N) space due to visited array and recursion stack space.