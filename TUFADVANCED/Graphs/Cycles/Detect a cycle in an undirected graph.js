// Detect a cycle in an undirected graph
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an undirected graph with V vertices labeled from 0 to V-1. The graph is represented using an adjacency list where adj[i] lists all nodes connected to node. Determine if the graph contains any cycles.

// Note: The graph does not contain any self-edges (edges where a vertex is connected to itself).


// Examples:

https://static.takeuforward.org/content/ProblemSetter-Eymk2V2R


// Input: V = 6, adj= [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]

// Output: True

// Explanation: The graph contains a cycle: 0 ->1 -> 2 -> 5 -> 4 -> 1.

https://static.takeuforward.org/content/ProblemSetter-ddy9fw2d

// Input: V = 4, adj= [[1, 2], [0], [0, 3], [2]]

// Output: False

// Explanation: The graph does not contain any cycles.

// Input: V = 4, adj= [[1, 2], [0, 2], [0, 1, 3], [2]]

// Output:
// True
// False

// Submit
// Constraints:
// E=number of edges
// 1 ≤ V, E ≤ 104

// Similar Problems

// Hint 1
// "Use DFS with a visited array to track traversal. A cycle exists if a visited node is reached again and it is not the parent node."

// Hint 2
// "Use Union-Find to track connected components. If an edge connects two nodes already in the same set, a cycle is detected."
//BFs

https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/ex.png-cImKheKU
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/1.png-rZRJkYpO
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/2.png-sSw-0sZX
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/3.png-VA9lBAyh
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/4.png-kP6IjNQ5
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/5.png-bm1RpU0C
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/6.png-C6QWF0vr
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/7.png-xhf4MLmg
https://static.takeuforward.org/premium/Graphs/Cycles/Detect%20a%20cycle%20in%20an%20undirected%20graph/8.png-qBY_Fdb2


class Solution {

    // Function to perform BFS traversal
    bfs(i, adj, visited) {
        // Queue to store {node, parent}
        let q = [];
        
        // Push initial node in queue with no one as parent
        q.push([i, -1]);
        
        // Mark the node as visited
        visited[i] = true;
        
        // Until the queue is empty
        while (q.length > 0) {
            // Get the node and its parent
            let [node, parent] = q.shift();
            
            // Traverse all the neighbors
            for (let it of adj[node]) {
                // If not visited
                if (!visited[it]) {
                    // Mark the node as visited
                    visited[it] = true;
                    
                    /* Push the new node in queue 
                    with curr node as parent */
                    q.push([it, node]);
                } 
                /* Else if it is visited with some 
                different parent a cycle is detected */
                else if (it !== parent) {
                    return true;
                }
            }
        }
        return false;
    }

    // Function to detect cycle in an undirected graph.
    isCycle(V, adj) {
        let visited = new Array(V).fill(false);
        let ans = false;
        
        // Start Traversal from every unvisited node
        for (let i = 0; i < V; i++) {
            if (!visited[i]) {
                // Start BFS traversal and update result
                ans = this.bfs(i, adj, visited);
                
                // Break if a cycle is detected
                if (ans) break;
            }
        }
        return ans;
    }
}

const V = 6;
const adj = [
    [1, 3],
    [0, 2, 4],
    [1, 5],
    [0, 4],
    [1, 3, 5],
    [2, 4]
];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to detect cycle in given graph.
const ans = sol.isCycle(V, adj);

// Output
if (ans) 
    console.log("The given graph contains a cycle.");
else 
    console.log("The given graph does not contain a cycle.");




//     Complexity Analysis:
// Time Complexity: O(V + E)
// (where V is the number of nodes and E is the number of edges in the graph)
// Traversing the complete graph overall which taken O(V+E) time.

// Space Complexity: O(V)
// Visited array takes O(V) space and in the worst case queue will store all nodes taking O(V) space.




//DFs
https://static.takeuforward.org/premium/Graphs/Cycles//image%20(4).png-LYZddkA5
https://static.takeuforward.org/premium/Graphs/Cycles//image%20(5).png-x6dw4atx
https://static.takeuforward.org/premium/Graphs/Cycles//image%20(6).png-ILJ8Rcb-
https://static.takeuforward.org/premium/Graphs/Cycles//The%20topological%20sort%20of%20the%20given%20graph%20is%20(1).png-2lzGmD5u
https://static.takeuforward.org/premium/Graphs/Cycles//The%20topological%20sort%20of%20the%20given%20graph%20is%20(2).png-4Bx_gkJk
https://static.takeuforward.org/premium/Graphs/Cycles//The%20topological%20sort%20of%20the%20given%20graph%20is%20(3).png-eYSaEacM







class Solution {
    // Function to perform DFS traversal
    dfs(i, adj, visited, prev) {
        // Mark the node as visited
        visited[i] = true;
        
        // Traverse all the neighbors
        for (let node of adj[i]) {
            // If not visited
            if (!visited[node]) {
                /* Recursively perform DFS, and 
                return true if cycle is found */
                if (this.dfs(node, adj, visited, i)) {
                    return true;
                }
            }
            /* Else if it is visited with some 
            different parent a cycle is detected */
            else if (node !== prev) {
                return true;
            }
        }
        
        // Return false if no cycle is detected
        return false;
    }

    // Function to detect cycle in an undirected graph.
    isCycle(V, adj) {
        // Visited array
        let visited = new Array(V).fill(false);
        
        // Start Traversal from every unvisited node
        for (let i = 0; i < V; i++) {
            if (!visited[i]) {
                /* Start DFS traversal, and 
                return true if cycle is found */
                if (this.dfs(i, adj, visited, -1)) {
                    return true;
                }
            }
        }
        
        // Return false if no cycle is detected
        return false;
    }
}

const main = () => {
    const V = 6;
    const adj = [
        [1, 3], 
        [0, 2, 4], 
        [1, 5], 
        [0, 4], 
        [1, 3, 5], 
        [2, 4]
    ];
    
    /* Creating an instance of 
    Solution class */
    const sol = new Solution();
    
    /* Function call to detect 
    cycle in given graph. */
    const ans = sol.isCycle(V, adj);
    
    // Output
    if (ans) 
        console.log("The given graph contains a cycle.");
    else 
        console.log("The given graph does not contain a cycle.");
};

main();





// Complexity Analysis:
// Time Complexity: O(V + E)
// (where V is the number of nodes and E is the number of edges in the graph)
// Traversing the complete graph overall which taken O(V+E) time.

// Space Complexity: O(V)
// Visited array takes O(V) space and in the worst case recursion stack will store O(V) calls taking O(V) space.