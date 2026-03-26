// Print Shortest Path
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a weighted undirected graph having n vertices numbered from 1 to n and m edges describing there are edges, where edges[i]=[ai,bi,wi], representing an edge from vertex ai to bi with weight wi.



// Find the shortest path between the vertex 1 and the vertex n and if path does not exist then return a list consisting of only -1. If there exists a path, then return a list whose first element is the weight of the path and the remaining elements represent the shortest path from vertex 1 to vertex n.


// Examples:


https://static.takeuforward.org/content/ProblemSetter-Bqkfe0u6



// Input: n = 5, m= 6, edges = [[1,2,2], [2,5,5], [2,3,4], [1,4,1],[4,3,3],[3,5,1]]

// Output: 5 1 4 3 5

// Explanation: The source vertex is 1. Hence, the shortest distance path of node 5 from the source will be 1->4->3->5 as this is the path with a minimum sum of edge weights from source to destination.

https://static.takeuforward.org/content/ProblemSetter-Jhz16YEs



// Input: n = 4, m = 4, edges = [[1,2,2], [2,3,4], [1,4,1],[4,3,3]]

// Output:1 1 4 

// Explanation: The source vertex is 1. Hence, the shortest distance path of node 4 from the source will be 1->4 as this is the path with the minimum sum of edge weights from source to destination.

// Input: n = 3, m = 1, edges = [[1,2,2]]

// Output:
// 2 1 3
// 2 1 2 3
// -1
// 1 1 3

// Submit
// Constraints:
// 2 <= n <= 104
// 0 <= m <= 2*104
// 0<= a, b <= n
// 1 <= w <= 105

// Hint 1
// Construct the graph using an adjacency list representation. Maintain a priority queue (min-heap) to always expand the closest (smallest distance) node first. Maintain a distance array dist[], setting all distances to inf (infinity), except dist[1] = 0.

// Hint 2
// Maintain a parent array parent[] to reconstruct the path. If n is unreachable, return [-1]. Otherwise, backtrack using parent[] to reconstruct the shortest path sequence.


https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Print%20Shortest%20Path/p1.drawio.png--GFJXIQR
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Print%20Shortest%20Path/p2-V8qvq1yt
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Print%20Shortest%20Path/p3-QYoKB44z
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Print%20Shortest%20Path/p4-rmaLDDzH
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Print%20Shortest%20Path/p5-Bu_CMU9N
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Print%20Shortest%20Path/p6-Ea1Fd6YV



//Priority Queue Implementation
class MinPriorityQueue {
    constructor() {
        this.heap = [];
    }

    enqueue(element) {
        this.heap.push(element);
        this.bubbleUp();
    }

    dequeue() {
        const min = this.heap[0];
        const end = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = end;
            this.bubbleDown();
        }
        return min;
    }

    bubbleUp() {
        let index = this.heap.length - 1;
        const element = this.heap[index];
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            let parent = this.heap[parentIndex];
            if (element[0] >= parent[0]) break;
            this.heap[index] = parent;
            index = parentIndex;
        }
        this.heap[index] = element;
    }

    bubbleDown() {
        let index = 0;
        const length = this.heap.length;
        const element = this.heap[0];
        while (true) {
            let leftChildIndex = 2 * index + 1;
            let rightChildIndex = 2 * index + 2;
            let leftChild, rightChild;
            let swap = null;

            if (leftChildIndex < length) {
                leftChild = this.heap[leftChildIndex];
                if (leftChild[0] < element[0]) {
                    swap = leftChildIndex;
                }
            }

            if (rightChildIndex < length) {
                rightChild = this.heap[rightChildIndex];
                if (
                    (swap === null && rightChild[0] < element[0]) ||
                    (swap !== null && rightChild[0] < leftChild[0])
                ) {
                    swap = rightChildIndex;
                }
            }

            if (swap === null) break;
            this.heap[index] = this.heap[swap];
            index = swap;
        }
        this.heap[index] = element;
    }

    isEmpty() {
        return this.heap.length === 0;
    }
}

class Solution {
    // Function to find the shortest 
    // path from node 1 to node n
    shortestPath(n, m, edges) {
        
        // Adjacency list to store graph
        const adj = Array.from({ length: n + 1 }, () => []);
        
        // Adding the edges to the graph
        for (const edge of edges) {
            adj[edge[0]].push([edge[1], edge[2]]);
            adj[edge[1]].push([edge[0], edge[2]]);
        }
        
        // Using priority queue to 
        // implement Dijkstra Algorithm
        const pq = new MinPriorityQueue();
        
        // Distance array
        const dist = new Array(n + 1).fill(Infinity);
        
        // Parent array
        const parent = Array.from({ length: n + 1 }, (_, i) => i);
        
        // Distance of source node 
        // (node 1) to itself is zero
        dist[1] = 0;
        
        // Push the source node to the queue.
        pq.enqueue([0, 1]);
        
        // Until the queue is empty
        while (!pq.isEmpty()) {
            // Get the pair containing node having 
            // minimum distance from source node
            const [dis, node] = pq.dequeue();
            
            // Iterate through the neighbors
            for (const [adjNode, edWt] of adj[node]) {
                // If the tentative distance to 
                // reach adjacent node is smaller 
                // than the known distance
                if (dis + edWt < dist[adjNode]) {
                    
                    // Update the known distance
                    dist[adjNode] = dis + edWt;
                    
                    // Push the new pair to priority queue
                    pq.enqueue([dis + edWt, adjNode]);
                    
                    // Update the parent of the adjNode 
                    // to the recent node(where it came from)
                    parent[adjNode] = node;
                }
            }
        }
        
        // If distance to the node could not be found, 
        // return an array containing -1.
        if (dist[n] === Infinity) {
            return [-1];
        }
        
        // Array to store the path
        const path = [];
        
        // Start from the destination node
        let node = n;
        
        // Iterate backwards from destination 
        // to source through the parent array
        while (parent[node] !== node) {
            // Add the node to the path
            path.push(node);
            // Take a step back
            node = parent[node];
        }
        
        // Add the source node to the path
        path.push(1);
        
        // Since the path stored is in a 
        // reverse order, reverse the array 
        // to get the actual path
        path.reverse();
        
        // Add the path weight in the beginning
        path.unshift(dist[n]);
        
        // Return the result
        return path;
    }
}

const n = 5, m = 6;
const edges = [
    [1,2,2], [2,5,5], [2,3,4], 
    [1,4,1], [4,3,3], [3,5,1]
];

// Creating an instance of 
// Solution class
const sol = new Solution();

// Function call to find the shortest distance 
// of each node from the source node
const ans = sol.shortestPath(n, m, edges);

// Output
console.log("The resulting path weight is:", ans[0]);
console.log("The path is:");
for (let i = 1; i < ans.length; i++) {
    console.log(ans[i], " ");
}





// Complexity Analysis:
// Time Complexity: O((N+M)*logN)

// Each node is processed once in the priority queue and deletion and insertion operation takes O(logN) time making it overall O(N*logN) in the worst case.
// For each vertex, all its edges are relaxed. This operation involves updating the priority queue, which takes O(logV) making it overall O(M*logN) for E edges in the worst case.
// Reconstructing the path involves tracing the parent array, which takes O(N) in the worst case (since we may trace back through all vertices).
// Space Complexity: O(N)

// The priority queue will store distances to all nodes in worst case leading to O(N) space.
// The distance array and parent array takes O(N) space each.
// The path array will store O(N) nodes in the worst case.