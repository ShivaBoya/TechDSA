// Course Schedule II
// 100
// Medium
// Companies
// Hint
// IFQ
// There are a total of N tasks, labeled from 0 to N-1. Given an array arr where arr[i] = [a, b] indicates that you must take course b first if you want to take course a. Find the order of tasks you should pick to finish all tasks.

// If no such ordering exists, return an empty array.


// Examples:
// Input: N = 4, arr = [[1,0],[2,1],[3,2]]

// Output: [0, 1, 2, 3]

// Explanation: First,finish task 0, as it has no prerequisites. Then,finish task 1, since it depends only on task 0. After that,finish task 2, since it depends only on task 1. Finally,finish task 3, since it depends only on task 2

// Input: N = 4, arr = [[0,1],[3,2],[1,3],[3,0]]

// Output: []

// Explanation: It is impossible to finish all the tasks. Let’s analyze the pairs:

// For pair {0, 1} → we need to finish task 1 first and then task 0 (order: 1 → 0).

// For pair {3, 2} → we need to finish task 2 first and then task 3 (order: 2 → 3).

// For pair {1, 3} → we need to finish task 3 first and then task 1 (order: 2 → 3 → 1 → 0).

// But for pair {3, 0} → we need to finish task 0 first and then task 3, which contradicts the previous order. So, it is not possible to finish all the tasks.

// Input: N = 2, arr = [[1,0]]

// Output:
// [0, 1]
// [1, 0]

// Submit
// Constraints:
//   1 <= N <= 2000
//   0 <= arr.length <= 5000
//   arr[i].length == 2
//   0 <= arr[i][0], arr[i][1] < N
//   All the pairs arr[i] are unique.

// Similar Problems

// Hint 1
// "This method relies on in-degree tracking, which counts how many prerequisites a task has. Any task with an in-degree of 0 (i.e., no prerequisites) can be executed immediately."

// Hint 2
// As each task is completed, it reduces the in-degree of dependent tasks, allowing more tasks to become available for execution. If at any point, no tasks with 0 in-degree remain while tasks

https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Course%20Schedule%20II/-HUHiI_hA


class Solution {

    /* Function to return the topological
     sorting of given graph */
    topoSort(V, adj) {
        
        // To store the In-degrees of nodes
        let inDegree = new Array(V).fill(0);
        
        // Update the in-degrees of nodes
        for (let i = 0; i < V; i++) {
            
            for (let it of adj[i]) {
                // Update the in-degree
                inDegree[it]++;
            }
        }

        // To store the result
        let ans = [];
        
        // Queue to facilitate BFS
        let q = [];
        
        // Add the nodes with no in-degree to queue
        for (let i = 0; i < V; i++) {
            if (inDegree[i] == 0) q.push(i);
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
                if (inDegree[it] == 0) q.push(it);
            }
        }
        
        // Return the result
        return ans;
    }
    
    /* Function to determine order
    of tasks to finish all tasks */
    findOrder(N, arr) {
        
        // To store the graph
        let adj = new Array(N).fill().map(() => []);
        
        // Form the graph
        for (let [u, v] of arr) {
            // Add the edge v-> u
            adj[v].push(u);
        }
        
        // Get the topological ordering of graph
        let topo = this.topoSort(N, adj);
        
        /* If it doesn't contain all nodes,
        it is impossible to finish all tasks */
        if (topo.length < N) return [];
        
        // Return the ordering otherwise
        return topo;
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

/* Function call to determine order
of tasks to finish all tasks */
const ans = sol.findOrder(N, arr);

// Output
console.log("The order to perform tasks is:");
console.log(ans.join(" "));



// Complexity Analysis:
// Time Complexity: O(V+E) (where V and E represent the number of nodes and edges in the given graph)

// Forming the graph takes O(E) time.
// Finding topological sort takes O(V+E) time.
// Space Complexity: O(V+E)

// Storing the graph takes O(E) space.
// Topological sorting algorithm uses extra O(V) computational space

