// Course Schedule I
// 100
// Hard
// Companies
// Hint
// IFQ
// There are a total of N tasks, labeled from 0 to N-1. Given an array arr where arr[i] = [a, b] indicates that you must take course b first if you want to take course a. Find if it is possible to finish all tasks.


// Examples:
// Input: N = 4, arr = [[1,0],[2,1],[3,2]]



// Output: True



// Explanation: It is possible to finish all the tasks in the order : 0 1 2 3.

// First, we will finish task 0. Then we will finish task 1, task 2, and task 3.

// Input: N = 4, arr = [[0,1],[3,2],[1,3],[3,0]]



// Output: False



// Explanation: It is impossible to finish all the tasks. Let’s analyze the pairs:

// For pair {0, 1} -> we need to finish task 1 first and then task 0. (order : 1 0).

// For pair{3, 2} -> we need to finish task 2 first and then task 3. (order: 2 3).

// For pair {1, 3} -> we need to finish task 3 first and then task 1. (order: 3 1).

// But for pair {3, 0} -> we need to finish task 0 first and then task 3 but task 0 requires task 1 and task 1 requires task 3. So, it is not possible to finish all the tasks.

// Input: N = 2, arr = [[1,0]]

// Output:
// True
// False

// Submit
// Constraints:
//   1 <= N <= 2000
//   0 <= arr.length <= 5000
//   arr[i].length == 2
//   0 <= arr[i][0], arr[i][1] < N
//   All the pairs arr[i] are unique.

// Similar Problems

// Hint 1
// "Construct the graph using an adjacency list. Compute the in-degree (number of prerequisites) for each node. Use Kahn’s Algorithm (BFS) to process nodes with zero in-degree (no prerequisites). If we can process all N tasks, return True; otherwise, return False (cycle exists)."

// Hint 2
// "Use DFS with a recursion stack to detect back edges (which indicate a cycle). If a cycle is found, return False; otherwise, return True."

https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Course%20Schedule%20I/-UvPB3Bu7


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
    
    /* Function to determine if all 
	the tasks can be finished */
    canFinish(N, arr) {
        
        // To store the graph
        let adj = new Array(N).fill().map(() => []);
        
        // Form the graph
        for(let it of arr) {
            let u = it[0];
            let v = it[1];
            
            // Add the edge v-> u
            adj[v].push(u);
        }
        
        // Get the topological ordering of graph
        let topo = this.topoSort(N, adj);
        
        /* If it doesn't contain
        all nodes, return false */
        if(topo.length < N) return false;
        
        // Return true otherwise
        return true;
    }
}

// Example usage
const N = 4;
const arr = [
    [1, 0],
    [2, 1],
    [3, 2]
];

const sol = new Solution();
const ans = sol.canFinish(N, arr);

// Output
if(ans) 
    console.log("All the tasks can be finished.");
else 
    console.log("All the tasks can not be finished.");


// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represents the number of nodes and edges in the given graph)

// Forming the graph takes O(E) time.
// Finding topological sort takes O(V+E) time.
// Space Complexity: O(V+E)

// Storing the graph takes O(E) space.
// Topological sorting algorithm uses extra O(V) computational space
