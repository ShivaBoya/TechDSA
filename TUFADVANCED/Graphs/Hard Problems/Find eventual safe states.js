// Find eventual safe states
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a directed graph with V vertices labeled from 0 to V-1. The graph is represented using an adjacency list where adj[i] lists all nodes adjacent to node i, meaning there is an edge from node i to each node in adj[i]. A node is a terminal node if there are no outgoing edges. A node is a safe node if every possible path starting from that node leads to a terminal node. Return an array containing all the safe nodes of the graph in ascending order.


// Examples:
// Input: V = 7, adj= [[1,2], [2,3], [5], [0], [5], [], []]

https://static.takeuforward.org/content/ProblemSetter-rrMbBwFC





// Output: [2, 4, 5, 6]


https://static.takeuforward.org/content/ProblemSetter-3KCPYxOn
// Explanation: 

// From node 0: two paths are there 0->2->5 and 0->1->3->0. 

// The second path does not end at a terminal node. So it is not 

// a safe node.

// From node 1: two paths exist: 1->3->0->1 and 1->2->5.

// But the first one does not end at a terminal node. So it is not a safe node.

// From node 2: only one path: 2->5 and 5 is a terminal node.

// So it is a safe node.

// From node 3: two paths: 3->0->1->3 and 3->0->2->5 

// but the first path does not end at a terminal node. 

// So it is not a safe node.

// From node 4: Only one path: 4->5 and 5 is a terminal node. 

// So it is also a safe node.

// From node 5: It is a terminal node. 

// So it is a safe node as well.

// From node 6: It is a terminal node. 

// So it is a safe node as well.

// Input: V = 4, adj= [[1], [2], [0,3], []]







// Output: [3]



// Explanation: Node 3 itself is a terminal node and it is a safe node as well. But all the paths from other nodes do not lead to a terminal node.So they are excluded from the answer.

// Input: V = 4, adj= [[1], [2], [0], []]

// Output:
// []
// [1, 2]
// [0]
// [3]

// Submit
// Constraints:
//   V == adj.length
//   1 <= V <= 104
//   0 <= adj[i].length <= n
//   0 <= adj[i][j] <= n - 1
//   adj[i] is sorted in a strictly increasing order.
//   The graph may contain self-loops.
//   The number of edges in the graph will be in the range [1, 4 * 104].

// Hint 1
// Reverse all edges (construct the reverse graph). Use Kahn’s Algorithm (BFS with indegree processing) to find nodes that can reach terminal nodes. Sort the result in ascending order before returning.

// Hint 2
// "Use DFS to detect cycles: Any node part of a cycle is not safe. Mark visited nodes and store results for faster lookup (memoization). If DFS reaches a terminal node or another known safe node,



//DFs





https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Find%20eventual%20safe%20states/Image_1-JrlypaPd

class Solution {
    // Function to perform DFS traversal 
    // while checking for safe nodes
    dfsCheck(node, adj, vis, pathVis, check) {
        // Mark the node as visited
        vis[node] = true;
        
        // Add the node to current path
        pathVis[node] = true;
        
        // Mark the node as potentially unsafe
        check[node] = false;
        
        // Traverse for adjacent nodes
        for (let it of adj[node]) {
            
            // When the node is not visited
            if (!vis[it]) {
                
                // Perform DFS recursively and if 
                // a cycle is found, return false
                if (this.dfsCheck(it, adj, vis, pathVis, check)) {
                    
                    // Return true since a 
                    // cycle was detected
                    return true;
                }

            }
            
            // Else if the node has been previously 
            // visited in the same path
            else if (pathVis[it]) {
                
                // Return true since a 
                // cycle was detected
                return true;
            }
        }
        
        // If the current node neither exist 
        // in a cycle nor points to a cycle, 
        // it can be marked as a safe node
        check[node] = true;
        
        // Remove the node from the current path
        pathVis[node] = false;
        
        // Return false since no cycle was found
        return false;
    }

    // Function to get the eventually safe nodes
    eventualSafeNodes(V, adj) {
        
        // Visited array
        let vis = new Array(V).fill(false);
        
        // Path Visited array
        let pathVis = new Array(V).fill(false);
        
        // To keep a check of safe nodes
        let check = new Array(V).fill(false);
        
        // Traverse the graph and 
        // check for safe nodes
        for (let i = 0; i < V; i++) {
            if (!vis[i]) {
                
                // Start DFS traversal
                this.dfsCheck(i, adj, vis, pathVis, check);
            }
        }
        
        // To store the result
        let ans = [];
        
        // Add the safe nodes to the result
        for (let i = 0; i < V; i++) {
            if (check[i]) 
                ans.push(i);
        }
        
        // Return the result
        return ans;
    }
}

// Main function
let V = 7;
let adj = [
     [1,2],
     [2,3],
     [5],
     [0],
     [5],
     [],
     []
];

// Creating an instance of 
// Solution class
let sol = new Solution(); 

// Function call to get the eventually 
// safe nodes in the given graph
let ans = sol.eventualSafeNodes(V, adj);

// Output
console.log("The eventually safe nodes in the graph are:");
for (let i = 0; i < ans.length; i++) {
    console.log(ans[i] + " ");
}







// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represents the number of nodes and edges in the given graph)
// DFS traversal takes O(V+E) time and adding the safe nodes to the result takes O(V) time.

// Space Complexity: O(V)
// The visited, path visited, and check array take O(V) space each and the recursion stack space will be O(V) in the worst case.



//BFs
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Find%20eventual%20safe%20states/Image_1-JrlypaPd
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Find%20eventual%20safe%20states/Image_1-kcjK5es_

class Solution {

    /* Function to return the topological
     sorting of given graph */
    topoSort(V, adj) {
        
        // To store the In-degrees of nodes
        let inDegree = new Array(V).fill(0);
        
        // Update the in-degrees of nodes
        for (let i = 0; i < V; i++) {
            
            for(let it of adj[i]) {
                // Update the in-degree
                inDegree[it]++;
            }
        }

        // To store the result
        let ans = [];
        
        // Queue to facilitate BFS
        let q = [];
        
        // Add the nodes with no in-degree to queue
        for(let i = 0; i < V; i++) {
            if(inDegree[i] == 0) q.push(i);
        }
        
        // Until the queue is empty
        while(q.length > 0) {
            
            // Get the node
            let node = q.shift();
            
            // Add it to the answer
            ans.push(node);
            
            // Traverse the neighbours
            for(let it of adj[node]) {
                
                // Decrement the in-degree
                inDegree[it]--;
                
                /* Add the node to queue if 
                its in-degree becomes zero */
                if(inDegree[it] == 0) q.push(it);
            }
        }
        
        // Return the result
        return ans;
    }
    
    /* Function to get the
    eventually safe nodes */
    eventualSafeNodes(V, adj) {
        
        // To store the reverse graph
        let adjRev = new Array(V).fill().map(() => []);
        
        // Reversing the edges
        for (let i = 0; i < V; i++) {
            
            // i -> it, it-> i
            for (let it of adj[i]) {
                
                // Add the edge to reversed graph
                adjRev[it].push(i);
            }
        }
        
        /* Return the topological 
        sort of the given graph */
        let result = this.topoSort(V, adjRev);
        
        // Sort the result
        result.sort((a, b) => a - b);
        
        // Return the result
        return result;
    }
}

// Example usage
const V = 7;
const adj = [
    [1, 2],
    [2, 3],
    [5],
    [0],
    [5],
    [],
    []
];

const sol = new Solution();
const ans = sol.eventualSafeNodes(V, adj);

// Output
console.log("The eventually safe nodes in the graph are:");
console.log(ans.join(" "));



// Complexity Analysis:
// Time Complexity: O(V+E) + O(V*logV) (where V and E represents the number of nodes and edges in the given graph)

// Reversing the graph takes O(E) time.
// Finding topological sort using Kahn's algorithm takes O(V+E) time.
// Sorting the nodes takes O(N*logN) time (where N is the number of safe nodes, which can go up to V in worst-case).
// Space Complexity: O(V+E)

// Storing the reversed graph takes O(E) space.
// Topological sorting algorithm uses extra O(V) space because of in-degrees array and queue data structure.

