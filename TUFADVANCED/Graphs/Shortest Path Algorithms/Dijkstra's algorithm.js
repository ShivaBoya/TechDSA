// Dijkstra's algorithm
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a weighted, undirected graph of V vertices, numbered from 0 to V-1, and an adjacency list adj where adj[i] is a list of lists containing two integers where the first integer of each list j denotes there is edge between i and j , second integers corresponds to the weight of that edge . 



// Given a source node S. Find the shortest distance of all the vertex from the source vertex S. Return a list of integers denoting shortest distance between each node and source vertex S. If a vertex is not reachable from source then its distance will be 109.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-_DG48OHc


// Input: V = 2, adj [] = [[[1, 9]], [[0, 9]]], S=0

// Output: [0, 9]

// Explanation: The shortest distance from node 0(source) to node 0 is 0 and the shortest distance from node 0 to node 1 is 6.
https://static.takeuforward.org/content/ProblemSetter-GlKv5O6L




// Input: V = 3,adj = [[[1, 1], [2, 6]], [[2, 3], [0, 1]], [[1, 3], [0, 6]]], S=2

// Output: [4, 3, 0]

// Explanation: 

// For node 0, the shortest path is 2->1->0 (distance=4)

// For node 1, the shortest path is 2->1 (distance=3)

// Input: V=4, adj = [[[1, 1], [3, 2]],[[0, 1], [2, 4]],[[1, 4], [3, 3]], [[0, 2], [2, 3]]], S=0

// Output:
// [1, 5, 2, 0]
// [0, 5, 1, 2]
// [0, 1, 5, 2]
// [0, 1, 1, 5]

// Submit
// Constraints:
// 1 ≤ V ≤ 10000
// 0 ≤ adj[i][j] ≤ 10000
// 1 ≤ adj.size() ≤ [ (V*(V - 1)) / 2 ]
// 0 ≤ S < V

// Similar Problems

// Hint 1
// Initialize a distance array dist[] where dist[i] stores the shortest known distance from S to i. Set all distances to 10^9 (infinity) except dist[S] = 0. Use a Min-Heap (Priority Queue) to always expand the current closest node.

// Hint 2
// For each node, check all adjacent nodes and relax their distances (dist[v] = min(dist[v], dist[u] + weight)). Continue until all nodes are processed.



//Using Min-Heap




// Minimum Priority Queue Implementation
class MinPriorityQueue {
    constructor() {
        this.heap = [];
    }

    // Insert a new element in the priority queue
    push(element) {
        this.heap.push(element);
        this.bubbleUp(this.heap.length - 1);
    }

    /* Remove and return the element with the 
    highest priority (smallest element) */
    pop() {
        if (this.heap.length === 1) return this.heap.pop();

        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown(0);

        return min;
    }

    // Get the element with the highest priority without removing it
    peek() {
        return this.heap[0];
    }

    // Return true if the priority queue is empty */
    isEmpty() {
        return this.heap.length === 0;
    }

    // Restore heap order after adding a new element
    bubbleUp(index) {
        const element = this.heap[index];
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            const parent = this.heap[parentIndex];
            if (element[0] >= parent[0]) break;
            this.heap[index] = parent;
            index = parentIndex;
        }
        this.heap[index] = element;
    }

    // Restore heap order after removing an element
    bubbleDown(index) {
        const length = this.heap.length;
        const element = this.heap[index];

        while (true) {
            let leftIndex = 2 * index + 1;
            let rightIndex = 2 * index + 2;
            let swapIndex = null;

            if (leftIndex < length) {
                if (this.heap[leftIndex][0] < element[0]) {
                    swapIndex = leftIndex;
                }
            }

            if (rightIndex < length) {
                if (
                    (swapIndex === null && this.heap[rightIndex][0] < element[0]) ||
                    (swapIndex !== null && this.heap[rightIndex][0] < this.heap[swapIndex][0])
                ) {
                    swapIndex = rightIndex;
                }
            }

            if (swapIndex === null) break;
            this.heap[index] = this.heap[swapIndex];
            index = swapIndex;
        }
        this.heap[index] = element;
    }
}

class Solution {
    /* Function to find the shortest distance of all 
    the vertices from the source vertex S. */
    dijkstra(V, adj, S) {
        // Custom min-priority queue
        let pq = new MinPriorityQueue();
        
        // Distance array
        let dist = new Array(V).fill(1e9);
        
        // Distance of source node from itself is 0
        dist[S] = 0;
        
        // Add the source node to the priority queue
        pq.push([0, S]);
        
        // Until the priority queue is empty
        while (!pq.isEmpty()) {
            // Get the tentative distance
            let [dis, node] = pq.pop();
            
            // Traverse all its neighbors
            for (let it of adj[node]) {
                let adjNode = it[0]; // node
                let edgeWt = it[1]; // edge weight
                
                /* If the tentative distance to 
                reach adjacent node is smaller 
                than the known distance */
                if (dis + edgeWt < dist[adjNode]) {
                    // Update the known distance
                    dist[adjNode] = dis + edgeWt;
                    
                    // Push the new pair in priority queue
                    pq.push([dist[adjNode], adjNode]);
                }
            }
        }
        
        // Return the result
        return dist;
    }
}

let V = 2, S = 0;
let adj = [
    [[1, 9]], 
    [[0, 9]]
];

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to find the shortest distance 
of each node from the source node */
let ans = sol.dijkstra(V, adj, S);

// Output
console.log("The shortest distance of nodes from the source node is: ");
for (let i = 0; i < V; i++) {
    console.log(ans[i] + " ");
}




// Complexity Analysis:
// Time Complexity: O((V+E)*logV) (where V and E represent the number of nodes and edges of the graph)

// Each node is processed once in the priority queue and deletion and insertion operation takes O(logV) time making it overall O(V*logV) in the worst case.
// For each vertex, all its edges are relaxed. This operation involves updating the priority queue, which takes O(logV) making it overall O(E*logV) for E edges in the worst case.
// Space Complexity: O(V)

// The priority queue will store distances to all nodes in worst case leading to O(V) space.
// The distance array takes O(V) space.




//Using Set

https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Dijkstra's%20algorithm/01.drawio.png-E-H4ahOI
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Dijkstra's%20algorithm/02.drawio.png-hwrItjf_
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Dijkstra's%20algorithm/03.drawio.png-GOur1sKp
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Dijkstra's%20algorithm/04.drawio.png-jpXar3CW



class Solution {

    /* Function to find the shortest distance of all 
     the vertices from the source vertex S. */
    dijkstra(V, adj, S) {

        // Set to store {dist, node}
        let st = new Set();
        
        // Distance array 
        let dist = Array(V).fill(1e9);
        
        // Distance of source node from itself is 0
        dist[S] = 0;
        
        // Adding the source node to set
        st.add([0, S]);
        
        // Until the set is empty
        while (st.size) {
            
            // Get the distance
            let [dis, node] = [...st][0];
            st.delete([...st][0]);
            
            // Traverse all its neighbors
            for (let it of adj[node]) {
                let adjNode = it[0]; // node
                let edgeWt = it[1]; // edge weight
                
                // If the tentative distance to 
                // reach adjacent node is smaller 
                // than the known distance
                if (dis + edgeWt < dist[adjNode]) {
                    
                    // If another longer known distance 
                    // is found, erase it from the set
                    if (dist[adjNode] !== Infinity)
                        st.delete([dist[adjNode], adjNode]);
                    
                    // Update the known distance
                    dist[adjNode] = dis + edgeWt;
                    
                    // Add the new pair to the set
                    st.add([dist[adjNode], adjNode]);
                }
            }
        }
        
        // Return the result
        return dist;
    }
}

// Main function
const main = () => {
    let V = 2, S = 0;
    let adj = [
        [[1, 9]], 
        [[0, 9]]
    ];
    
    // Creating an instance of 
    // Solution class
    let sol = new Solution();
    
    // Function call to find the shortest distance 
    // of each node from the source node
    let ans = sol.dijkstra(V, adj, S);
    
    // Output
    console.log("The shortest distance of nodes from the source node is: ", ans.join(" "));
};

main();




// Complexity Analysis:
// Time Complexity: O((V+E)*logV) (where V and E represent the number of nodes and edges of the graph)

// Each node is processed once in the set and deletion and insertion operation takes O(logV) time making it overall O(V*logV) in the worst case.
// For each node, all its edges are relaxed. This operation involves updating the set, which takes O(logV) making it overall O(E*logV) for E edges in the worst case.
// Space Complexity: O(V)

// The set will store distances to all nodes in worst case leading to O(V) space.
// The distance array takes O(V) space.