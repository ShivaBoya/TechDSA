// Bipartite graph
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an undirected graph with V vertices labeled from 0 to V-1. The graph is represented using an adjacency list where adj[i] lists all nodes connected to node. Determine if the graph is bipartite or not.



// A graph is bipartite if the nodes can be partitioned into two independent sets A and B such that every edge in the graph connects a node in set A and a node in set B.


// Examples:
// Input: V=4, adj = [[1,3],[0,2],[1,3],[0,2]]



// Output: True

// Explanation: The given graph is bipartite since, we can partition the nodes into two sets: {0, 2} and {1, 3}.

// Input: V=4, adj = [[1,2,3],[0,2],[0,1,3],[0,2]]

// Output: False

// Explanation: The graph is not bipartite. If we attempt to partition the nodes into two sets, we encounter an edge that connects two nodes within the same set, which violates the bipartite property.

// Input: V=5, adj = [[1,3],[0,2],[1,4],[0,4],[2,3]]

// Output:
// True
// False

// Submit
// Constraints:
// E=number of edges
// 1 ≤ V, E ≤ 104

// Hint 1
// "Use BFS to color nodes alternately (like a checkerboard pattern). If a node is already colored with the same color as its adjacent node, the graph is not bipartite."

// Hint 2
// "Recursively assign alternating colors to adjacent nodes. If any conflict is found, return False."


//BFs
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/1.png-_GgBzzbI
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/2.png-sfN3os72
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/3.png-Fbv9GVfo
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/4.png-wN8nYffa

class Solution {
    
    /* Function to perform BFS traversal and color
    the nodes with alternate colors in a component */
    bfs(start, V, adj, color) {
        // Queue for BFS traversal
        const q = [];
        
        // Add initial node to queue
        q.push(start);
        color[start] = 0; // Mark it with a color
        
        // While queue is not empty
        while (q.length > 0) {
            // Get the node
            const node = q.shift();
            
            // Traverse all its neighbors
            for (const it of adj[node]) {
                
                // If not already colored
                if (color[it] === -1) {
                    
                    // Color it with opposite color.
                    color[it] = 1 - color[node];
                    
                    // Push the node in queue
                    q.push(it);
                }
                
                // Else if the neighbor has same color as node
                else if (color[it] === color[node]) {
                    
                    // Return false, as the 
                    // component is not bipartite
                    return false;
                }
            }
        }
        
        // Return true if the component is bipartite
        return true;
    }
    
    /* Function to check if the 
    given graph is bipartite */
    isBipartite(V, adj) {
        
        // To store the color of nodes, where 
        // each node is uncolored initially
        const color = Array(V).fill(-1);
        
        // Traverse all the nodes 
        for (let i = 0; i < V; i++) {
            
            // If not colored, start the traversal
            if (color[i] === -1) {
                // Return false if graph is not bipartite
                if (!this.bfs(i, V, adj, color))
                    return false;
            }
        }
        
        // Return true if each 
        // component is bipartite
        return true;
    }
}




// Complexity Analysis:
// Time Complexity: O(V+E) (where V is the number of nodes and E is the number of edges in the graph)
// The BFS Traversal takes O(V+E) time.

// Space Complexity: O(V)
// The color array takes O(V) space and queue space for BFS is O(V) for the worst case.



//DFs

https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/ex.png-14aWwZW5
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/1.png-ElLPBoGU
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/2.png-2ovdF3ae
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/3.png-bNziqJYy
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/4.png-PfQnHgL6
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/5.png-NfKdzeOy
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/6.png-u-kOvYQk
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/7.png-KSnEFSCY
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/8.png-toebst6S
https://static.takeuforward.org/premium/Graphs/Cycles/Bipartite%20graph/9.png-jUfE9PL5





class Solution {

    /* Function to perform DFS traversal and 
    color the nodes with alternate colors*/
    dfs(node, col, color, adj) {
        // Color the current node
        color[node] = col;

        // Traverse adjacent nodes
        for (let it of adj[node]) {
            // if uncoloured
            if (color[it] === -1) {
                // Recursively color the nodes 
                if (!this.dfs(it, 1 - col, color, adj)) 
                    return false;
            }
            // if previously coloured and have the same colour
            else if (color[it] === col) {
                // Return false as it is not bipartite
                return false;
            }
        }
        // Return true if all the nodes can 
        // be colored with alternate colors
        return true;
    }

    /* Function to check if the 
    given graph is bipartite */
    isBipartite(V, adj) {
        // To store the color of nodes, where 
        // each node is uncolored initially
        let color = new Array(V).fill(-1);

        // Start Traversal of connected components
        for (let i = 0; i < V; i++) {
            // if a node is not colored, 
            // a new component is found
            if (color[i] === -1) {
                // Start DFS traversal 
                // and color each node
                if (!this.dfs(i, 0, color, adj)) {
                    // Return false if component 
                    // is found not to be bipartite
                    return false;
                }
            }
        }
        // Return true if each 
        // component is bipartite
        return true;
    }
}

const main = () => {
    const V = 4;
    const adj = [
        [1, 3],
        [0, 2],
        [1, 3],
        [0, 2]
    ];

    // Creating an instance of Solution class
    const sol = new Solution();

    // Function call to check if the given graph is bipartite
    const ans = sol.isBipartite(V, adj);

    // Output
    if (ans) 
        console.log("The given graph is a bipartite graph.");
    else 
        console.log("The given graph is not a bipartite graph.");
}

main();




// Complexity Analysis:
// Time Complexity: O(V+E) (where V is the number of nodes and E is the number of edges in the graph.)
// The DFS Traversal takes O(V+E) time.

// Space Complexity: O(V)
// The color array takes O(V) space and recursion stack space for DFS is O(V) for the worst case.