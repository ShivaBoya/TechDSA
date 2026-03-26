// Topological sort or Kahn's algorithm
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a Directed Acyclic Graph (DAG) with V vertices labeled from 0 to V-1.The graph is represented using an adjacency list where adj[i] lists all nodes connected to node. Find any Topological Sorting of that Graph.



// In topological sorting, node u will always appear before node v if there is a directed edge from node u towards node v(u -> v).



// The Output will be True if your topological sort is correct otherwise it will be False.


// Examples:
// Input: V = 6,adj=[ [ ], [ ], [3], [1], [0,1], [0,2] ]



https://static.takeuforward.org/content/ProblemSetter-YmZlLBfA



// Output: [5, 4, 2, 3, 1, 0]

// Explanation: A graph may have multiple topological sortings. 

// The result is one of them. The necessary conditions 

// for the ordering are:

// According to edge 5 -> 0, node 5 must appear before node 0 in the ordering.

// According to edge 4 -> 0, node 4 must appear before node 0 in the ordering.

// According to edge 5 -> 2, node 5 must appear before node 2 in the ordering.

// According to edge 2 -> 3, node 2 must appear before node 3 in the ordering.

// According to edge 3 -> 1, node 3 must appear before node 1 in the ordering.

// According to edge 4 -> 1, node 4 must appear before node 1 in the ordering.



// The above result satisfies all the necessary conditions. 

// [4, 5, 2, 3, 1, 0] is also one such topological sorting 

// that satisfies all the conditions.

// Input: V = 4, adj=[ [ ], [0], [0], [0] ]


https://static.takeuforward.org/content/ProblemSetter-ZqsXEYq1




// Output: [3, 2, 1, 0]

// Explanation: The necessary conditions for the ordering are:

// For edge 1 -> 0 node 1 must appear before node 0.

// For edge 2 -> 0 node 1 must appear before node 0.

// For edge 3 -> 0 node 1 must appear before node 0.

// Input: V = 3, adj=[[1], [2], []]

// Output:
// [0, 2, 1]
// [2, 1, 0]
// [0, 1, 2]
// [1. 2. 0]

// Submit
// Constraints:
//  E=number of edges
//  1 ≤ V, E ≤ 104

// Hint 1
// "Perform DFS on unvisited nodes. Push nodes to a stack after all their neighbors are visited (post-order traversal). The reverse of the stack gives a valid topological order."

// Hint 2
// "Maintain an in-degree array (count of incoming edges for each node). Start with nodes having 0 in-degree (no dependencies). Process each node and reduce the in-degree of its neighbors




//DFs
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/1.png-Kpo_-Vfk
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/2.png-Sp2Xi0vR
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/3.png-1iA57QCx
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/4.png-BHCRz9pe
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/5.png-3TTO6OOf
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/6.png-mmGykUYF
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/7.png-E9Pt7dFf



class Solution {
    // Function to perform DFS traversal
    dfs(node, adj, vis, st) {
        // Mark the node as visited
        vis[node] = 1;
        
        // Traverse all the neighbors
        for (let it of adj[node]) {
            
            // If not visited, recursively perform DFS.
            if (vis[it] === 0) this.dfs(it, adj, vis, st);
        }
        
        // Add the current node to stack 
        // once all the nodes connected to it 
        // have been processed
        st.push(node);
    }

    // Function to return list containing 
    // vertices in Topological order
    topoSort(V, adj) {
        // To store the result
        let ans = [];
        
        // Stack to store processed 
        // nodes in reverse order
        let st = [];
        
        // Visited array
        let vis = new Array(V).fill(0);
        
        // Traverse the graph
        for (let i = 0; i < V; i++) {
            
            // Start DFS traversal for unvisited node
            if (vis[i] === 0) {
                this.dfs(i, adj, vis, st);
            }
        }
        
        // Until the stack is empty
        while (st.length > 0) {
            
            // Add the top of stack to result
            ans.push(st.pop());
        }
        
        // Return the result
        return ans;
    }
}

// Main function to test the code
const main = () => {
    
    const V = 6;
    const adj = [
        [], 
        [], 
        [3], 
        [1], 
        [0, 1], 
        [0, 2]
    ];
    
    // Creating an instance of 
    // Solution class
    const sol = new Solution();
    
    // Function call to return the 
    // topological sorting of given graph
    const ans = sol.topoSort(V, adj);
    
    // Output
    console.log("The topological sorting of the given graph is:");
    for (let i = 0; i < V; i++) {
        console.log(ans[i] + " ");
    }
};

// Call the main function
main();



// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represent the number of nodes and edges in the graph)
// A simple DFS traversal takes O(V+E) time.

// Space Complexity: O(V)
// The stack will store at most V nodes taking O(V) space and the array to store the topological sort takes O(V) space.





//BFs (Kahns Algorithm)
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/1.png-lPVR-4T1
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/2.png-Z8P82JtN
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/3.png-CiyYKBur
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/4.png-TIfmQ3w5
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/5.png-ceqwmA8H
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/image-6-8qGvLY3R
https://static.takeuforward.org/premium/Graphs/Cycles/Topological%20sort%20or%20Kahn's%20algorithm/7.png-8BxztsJI




class Solution {
    /* Function to return the topological
     sorting of given graph */
    topoSort(V, adj) {
        
        // To store the result
        let ans = [];
        
        // To store the In-degrees of nodes
        let inDegree = new Array(V).fill(0);
        
        // Calculating the In-degree of the given graph
        for (let i = 0; i < V; i++) {
            for (let it of adj[i]) inDegree[it]++;
        }
        
        // Queue to facilitate BFS
        let q = [];
        
        // Add the nodes with no in-degree to queue
        for (let i = 0; i < V; i++) {
            if (inDegree[i] === 0) q.push(i);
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
                
                /* Add the node to queue if 
                its in-degree becomes zero */
                if (inDegree[it] === 0) q.push(it);
            }
        }
        
        // Return the result
        return ans;
    }
}

// Main function to test the code
const main = () => {
    
    const V = 6;
    const adj = [
        [], 
        [], 
        [3], 
        [1], 
        [0, 1], 
        [0, 2]
    ];
    
    /* Creating an instance of 
    Solution class */
    const sol = new Solution();
    
    /* Function call to return the 
    topological sorting of given graph */
    const ans = sol.topoSort(V, adj);
    
    // Output
    console.log("The topological sorting of the given graph is:");
    for (let i = 0; i < V; i++) {
        console.log(ans[i] + " ");
    }
};

// Call the main function
main();



// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represent the number of nodes and edges in the graph)
// A simple BFS traversal takes O(V+E) time.

// Space Complexity: O(V)
// Array to store in-degrees require O(V) space and queue space will store O(V) nodes at maximum.