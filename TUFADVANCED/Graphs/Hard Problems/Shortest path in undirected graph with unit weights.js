// Shortest path in undirected graph with unit weights
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a Undirected Graph of N vertices from 0 to N-1 and M edges and a 2D Integer array edges, where there is a edge from vertex edges[i][0] to vertex edges[i][1] of unit weight.



// Find the shortest path from the source to all other nodes in this graph. In this problem statement, we have assumed the source vertex to be ‘0’. If a vertex is unreachable from the source node, then return -1 for that vertex.


// Examples:
// Input: n = 9, m = 10, edges = [[0,1],[0,3],[3,4],[4,5],[5, 6],[1,2],[2,6],[6,7],[7,8],[6,8]]



// Output: 0 1 2 1 2 3 3 4 4



// Explanation:

// The above output array shows the shortest path to all 

// the nodes from the source vertex (0), Dist[0] = 0, Dist[1] = 1 , Dist[2] = 2 , …. Dist[8] = 4.Where Dist[node] is the shortest path between src and the node. For a node, if the value of Dist[node]= -1, then we conclude that the node is unreachable from the src node.

// Input: n = 8, m = 10, edges =[[1,0],[2,1],[0,3],[3,7],[3,4],[7,4],[7,6],[4,5],[4,6],[6,5]]



// Output: 0 1 2 1 2 3 3 2



// Explanation: 

// The above output list shows the shortest path to all the nodes from the source vertex (0), Dist[0] = 0, Dist[1] = 1, Dist[2] = 2,.....Dist[7] = 2.

// Input: n = 3, m = 1, edges = [[1,2]]

// Output:
// 0 -1 -1
// -1 -1 -1
// 0 1 1
// 0 0 0

// Submit
// Constraints:
// 1<=n,m<=104
// 0<=edges[i][j]<=n-1

// Similar Problems

// Hint 1
// Perform a topological sort to find an ordering of nodes where every node appears before its dependent nodes. Initialize a distance array with inf (or a large value) for all nodes, except for the source node (0), which is initialized to 0.

// Hint 2
// Process the nodes in topological order, updating the shortest distances for all adjacent nodes using edge relaxation:dist[v]=min(dist[v],dist[u]+weight[u→v]). If a node remains unreachable (inf distance), return

https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/m1.drawio%20(1).png-Xmg0B29Z
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/m2.drawio%20(1).png-b5BEwdUh
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/m3.drawio%20(1).png-4H8qK9fC



https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/-cA8nJJI7


https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/5.drawio.png-Zf6FZQM8
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/6.drawio%20(1).png-VU4yV77m
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Shortest%20path%20in%20undirected%20graph%20with%20unit%20weights/7.drawio.png-65wgVS-Y





class Solution {

    // Function to perform BFS traversal
    bfs(src, adj, dist) {
        
        // Distance of source node from itself is zero
        dist[src] = 0; 
        
        // Queue to facilitate BFS traversal
        const q = [];
        
        // Adding source node to queue
        q.push(src); 
        
        // Until the queue is empty
        while (q.length) {
            
            // Get the node from queue
            const node = q.shift();
            
            // Traverse all its neighbors
            adj[node].forEach(adjNode => {
                
                // If a shorter distance is found
                if (dist[node] + 1 < dist[adjNode]) {
                    
                    // Update the distance
                    dist[adjNode] = 1 + dist[node]; 
                    
                    // Add the node to the queue
                    q.push(adjNode); 
                }
            });
        }
    }
    
    /* Function to get the shortest path 
    for every node from source node 0 */
    shortestPath(edges, N, M) {

        // To store the graph
        const adj = Array.from({ length: N }, () => []);
        
        // Add edges to the graph
        edges.forEach(edge => {
            const u = edge[0]; // first node
            const v = edge[1]; // second node
            
            // Add the edge
            adj[u].push(v);
            adj[v].push(u);
        });
        
        // Distance array to store the shortest paths
        const dist = Array(N).fill(Infinity);
        
        // Start the BFS traversal from source node
        this.bfs(0, adj, dist);
        
        // If a node is unreachable, 
        // updating its distance to -1
        for (let i = 0; i < N; i++) {
            if (dist[i] === Infinity) 
                dist[i] = -1;
        }
        
        // Return the result
        return dist;
    }
}

// Main function to execute the code
const main = () => {
    
    const N = 9;
    const M = 10;
    const edges = [
        [0, 1], [0, 3], [3, 4], 
        [4, 5], [5, 6], [1, 2], 
        [2, 6], [6, 7], [7, 8], [6, 8]
    ];
    
    // Creating an instance of Solution class
    const sol = new Solution();
    
    // Function call to determine shortest paths
    const ans = sol.shortestPath(edges, N, M);
    
    // Output
    console.log("The shortest distance of every node from source node is:");
    for (let i = 0; i < N; i++) {
        process.stdout.write(ans[i] + " ");
    }
};

main();






// Complexity Analysis:
// Time Complexity: O(N+M)

// Creating the graph takes O(M) time.
// BFS traversal of graph takes O(N+M) time.
// Updating distance of unreachable node takes O(N) time.
// Space Complexity: O(N+M)

// Storing the graph requires O(M) space.
// Visited array takes O(N) space.
// The queue space taken during BFS traversal will be O(N) in worst case.