// Number of ways to arrive at destination
// 100
// Hard
// Companies
// Hint
// IFQ
// A city consists of n intersections numbered from 0 to n - 1 with bi-directional roads between some intersections. The inputs are generated such that one can reach any intersection from any other intersection and that there is at most one road between any two intersections.



// Given an integer n and a 2D integer array ‘roads’ where roads[i] = [ui, vi, timei] means that there is a road between intersections ui and vi that takes timei minutes to travel. Determine the number of ways to travel from intersection 0 to intersection n - 1 in the shortest amount of time.



// Since the answer may be large, return it modulo 109 + 7.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-n4bXXNh5



// Input: n=7, m=10, roads= [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]

// Output: 4

// Explanation: 

// The four ways to get there in 7 minutes (which is the shortest calculated time) are:

// - 0 6

// - 0 4 6

// - 0 1 2 5 6

// - 0 1 3 5 6

https://static.takeuforward.org/content/ProblemSetter-vh3sQIWk



// Input: n=6, m=8, roads= [[0,5,8],[0,2,2],[0,1,1],[1,3,3],[1,2,3],[2,5,6],[3,4,2],[4,5,2]]

// Output: 3

// Explanation: 

// The three ways to get there in 8 minutes (which is the shortest calculated time) are:

// - 0 5

// - 0 2 5

// - 0 1 3 4 5

// Input: n = 4, m = 4, roads = [[0, 1, 10], [1, 2, 7], [2, 3, 4], [0, 3, 3]]

// Output:
// 7
// 4
// 0
// 1

// Submit
// Constraints:
// 1 <= n <= 200
// n - 1 <= roads.length <= n * (n - 1) / 2
// roads[i].length == 3
// 0 <= ui, vi <= n - 1
// 1 <= timei <= 109
// ui != vi

// Similar Problems

// Hint 1
// Use Dijkstra’s Algorithm with a priority queue (min-heap). Maintain a distance array (dist[]) initialized to infinity (∞) for all intersections except dist[0] = 0.

// Hint 2
// Maintain a ways array (ways[]), where ways[i] stores the number of ways to reach intersection i using the shortest path. Initialize ways[0] = 1. Process nodes in priority queue (smallest travel time


https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Number%20of%20ways%20to%20arrive%20at%20destination/Image_1-FU1wL1vl


https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms//K%20(15).png-ynF212A3
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms//K%20(16).png-qrtQewOg
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms//K%20(17).png-urFpJ5Xb
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms//K%20(18).png-w6wZhooE


// Class implementation Min heap
class MinPriorityQueue {
    constructor() {
        this.heap = [];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    enqueue(element) {
        this.heap.push(element);
        this.bubbleUp();
    }

    dequeue() {
        if (this.heap.length === 1) {
            return this.heap.pop();
        }
        const top = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown();
        return top;
    }

    bubbleUp() {
        let index = this.heap.length - 1;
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

    bubbleDown() {
        let index = 0;
        const length = this.heap.length;
        const element = this.heap[index];
        while (true) {
            let leftChildIndex = 2 * index + 1;
            let rightChildIndex = 2 * index + 2;
            let leftChild, rightChild;
            let swapIndex = null;

            if (leftChildIndex < length) {
                leftChild = this.heap[leftChildIndex];
                if (leftChild[0] < element[0]) {
                    swapIndex = leftChildIndex;
                }
            }

            if (rightChildIndex < length) {
                rightChild = this.heap[rightChildIndex];
                if (
                    (swapIndex === null && rightChild[0] < element[0]) ||
                    (swapIndex !== null && rightChild[0] < leftChild[0])
                ) {
                    swapIndex = rightChildIndex;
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

    /* Function to get the number of ways to arrive
    at destinations in shortest possible time */
    countPaths(n, roads) {
        
        const mod = 1e9 + 7; // Mod value
        
        // To store the graph
        const adj = Array.from({ length: n }, () => []);
        
        // Adding the edges to the graph
        for (const it of roads) {
            adj[it[0]].push([it[1], it[2]]);
            adj[it[1]].push([it[0], it[2]]);
        }
        
        /* Array to store the minimum 
        time to get to nodes */
        const minTime = Array(n).fill(Infinity);
        
        /* To store the number of 
        ways to reach nodes */
        const ways = Array(n).fill(0);
        
        // Priority queue to store: {time, node}
        const pq = new MinPriorityQueue();
        
        // Initial configuration
        minTime[0] = 0;
        ways[0] = 1;
        pq.enqueue([0, 0]);
        
        // Until the priority queue is empty
        while (!pq.isEmpty()) {
            
            // Get the element
            const [time, node] = pq.dequeue();
            
            // Traverse its neighbors
            for (const [adjNode, travelTime] of adj[node]) {
                
                /* If the current time taken is less than
                earlier known time to reach adjacent node */
                if (minTime[adjNode] > time + travelTime) {
                    
                    // Update the time to reach adjacent node
                    minTime[adjNode] = time + travelTime;
                    
                    // Update the number of ways
                    ways[adjNode] = ways[node];
                    
                    // Add the new element in priority queue
                    pq.enqueue([minTime[adjNode], adjNode]);
                }
                
                /* Else if the current time taken is same as
                earlier known time to reach adjacent node */ 
                else if (minTime[adjNode] === time + travelTime) {
                    
                    /* Update the number of ways 
                    to reach adjacent nodes */
                    ways[adjNode] = (ways[adjNode] + ways[node]) % mod;
                }
            }
        }
        
        // Return the result
        return ways[n - 1] % mod;
    }
}

// Example usage
const n = 7;
const roads = [
    [0, 6, 7], [0, 1, 2], [1, 2, 3],
    [1, 3, 3], [6, 3, 3], [3, 5, 1],
    [6, 5, 1], [2, 5, 1], [0, 4, 5],
    [4, 6, 2]
];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to get the number of ways to 
arrive at destinations in shortest possible time */
const ans = sol.countPaths(n, roads);

// Output
console.log("The number of ways to arrive at destinations in shortest possible time is: " + ans);



// Complexity Analysis:
// Time Complexity: O(M*logN) A simple Dijkstra's algorithm is used which takes O(E*logV) time (where V and E represents the number of nodes and edges in the graph respectively).

// Space Complexity: O(N)

// Dijkstra's Algorithm will take extra O(N) space due to priority queue and array to store minimum time to reach nodes.
// The array to store the number of ways take O(N) space.