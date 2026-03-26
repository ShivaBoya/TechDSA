// Detect a cycle in a directed graph
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a directed graph with V vertices labeled from 0 to V-1. The graph is represented using an adjacency list where adj[i] lists all nodes connected to node. Determine if the graph contains any cycles.


// Examples:
// Input: V = 6, adj= [ [1], [2, 5], [3], [4], [1], [ ] ]



https://static.takeuforward.org/content/ProblemSetter-Do8SOPHS



// Output: True



// Explanation: The graph contains a cycle: 1 -> 2 -> 3 -> 4 -> 1.

// Input: V = 4, adj= [[1,2], [2], [], [0,2]]



// Output: False



// Explanation: The graph does not contain a cycle.

// Input: V = 3, adj= [[1], [2], [0]]

// Output:
// True
// False

// Submit
// Constraints:
//   E=number of edges
//   1 ≤ V, E ≤ 104

// Similar Problems

// Hint 1
// "Use DFS with a recursion stack to track visited nodes. A cycle exists if a node is visited again while still being processed (present in the recursion stack)."

// Hint 2
// "A DAG (Directed Acyclic Graph) can always be topologically sorted. If a valid topological sort is not possible (i.e., not all nodes are processed), a cycle exists."







//DFs

https://static.takeuforward.org/wp/uploads/2022/10/g-19-final-gif-2.gif


class Solution {
    
    // Function to perform DFS traversal
    dfs(node, adj, visited, pathVisited) {
        // Mark the node as path visited
        visited[node] = true;
        
        // Mark the node as path visited
        pathVisited[node] = true;
        
        // Traverse all the neighbors
        for(let it of adj[node]) {
            
            /* If the neighbor is already visited 
            in the path, a cycle is detected */
            if(pathVisited[it]) 
                return true;
            
            /* Else if the node is unvisited, 
            perform DFS recursively from this node */
            else if(!visited[it]) {
                
                // If cycle is detected, return true
                if(this.dfs(it, adj, visited, pathVisited)) 
                    return true;
            }
        }
        
        // Remove the node from path 
        pathVisited[node] = false;
        
        // Return false if no cycle is detected
        return false;
    }
    
    // Function to detect cycle in a directed graph.
    isCyclic(V, adj) {
        
        // Visited array
        let visited = new Array(V).fill(false);
        
        /* Array to mark nodes that are 
        visited in a particular path */
        let pathVisited = new Array(V).fill(false);
        
        // Traverse the graph
        for(let i = 0; i < V; i++) {
            if(!visited[i]) {
                
                // If a cycle is found, return true
                if(this.dfs(i, adj, visited, pathVisited)) 
                    return true;
            }
        }
        
        /* Return false if no cycle is 
        detected in any component */
        return false;
    }
}

const main = () => {
    
    let V = 6;
    let adj = [
        [1], 
        [2, 5], 
        [3], 
        [4], 
        [1],
        [] 
    ];
    
    /* Creating an instance of 
    Solution class */
    let sol = new Solution(); 
    
    /* Function call to determine if cycle 
    exists in given directed graph */
    let ans = sol.isCyclic(V, adj);
    
    // Output
    if(ans)
        console.log("The given directed graph contains a cycle.");
    else 
        console.log("The given directed graph does not contain a cycle.");
}

main();

// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represent the number of nodes and edges in the graph)
// A simple DFS traversal takes O(V+E) time.

// Space Complexity: O(V)
// The visited array and Path Visited array take O(V) space each and the recursion stack space during DFS traversal will be O(V).




//BFs

https://static.takeuforward.org/premium/Graphs/Cycles%20/Detect%20a%20cycle%20in%20a%20directed%20graph/Image_1-o4y1NwXO


class Solution {
    /* Function to return the topological 
     sorting of given graph */
    topoSort(V, adj) {
        // To store the result
        let ans = [];
        
        // To store the In-degrees of nodes
        let inDegree = new Array(V).fill(0);
        
        /* Calculating the In-degree 
        of the given graph */
        for (let i = 0; i < V; i++) {
            for (let it of adj[i]) {
                inDegree[it]++;
            }
        }
        
        // Queue to facilitate BFS
        let q = [];
        
        // Add the nodes with no in-degree to queue
        for (let i = 0; i < V; i++) {
            if (inDegree[i] === 0) {
                q.push(i);
            }
        }
        
        // Until the queue is empty
        while (q.length > 0) {
            // Get the node
            let node = q.shift();
            
            // Add it to the answer
            ans.push(node);
            
            // Traverse the neighbours
            for (let it of adj[node]) {
                // Decrement the in-degree
                inDegree[it]--;
                
                /* Add the node to queue if its 
                in-degree becomes zero */
                if (inDegree[it] === 0) {
                    q.push(it);
                }
            }
        }
        
        // Return the result
        return ans;
    }

    // Function to detect cycle in a directed graph.
    isCyclic(V, adj) {
        // To store the topological ordering
        let topo = this.topoSort(V, adj);
        
        /* If topological sort doesn't include all 
        nodes, the graph is cyclic in nature */
        if (topo.length < V) {
            return true;
        }
        
        // Else the graph is acyclic
        return false;
    }
}

let V = 6;
let adj = [
    [1],
    [2, 5],
    [3],
    [4],
    [1],
    []
];

// Creating an instance of Solution class
let sol = new Solution();

// Function call to determine if cycle exists in given directed graph
let ans = sol.isCyclic(V, adj);

// Output
if (ans) {
    console.log("The given directed graph contains a cycle.");
} else {
    console.log("The given directed graph does not contain a cycle.");
}


// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represent the number of nodes and edges in the graph)
// Topological Sort based on BFS (Kahn's Algorithm) takes O(V+E) time.

// Space Complexity: O(V)
// Array required to store in-degrees takes up O(V) space and queue space will be O(V) in the worst case.
