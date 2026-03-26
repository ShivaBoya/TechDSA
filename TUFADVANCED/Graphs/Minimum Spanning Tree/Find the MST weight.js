// Find the MST weight
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a weighted, undirected, and connected graph with V vertices numbered from 0 to V-1 and E edges.

// The ith edge is represented by [ai,bi,wi], where ai and bi denotes the endpoint of the edge and the wi denotes the weight of the edge.



// Find the sum of the weights of the edges in the Minimum Spanning Tree (MST) of the graph. 



// A minimum spanning tree (MST) or minimum weight spanning tree is a subset of the edges of a connected, edge-weighted undirected graph that connects all the vertices together, without any cycles and with the minimum possible total edge weight.



// Note : The input to the function in code editor is giving in form of adjacency list.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-VMx0t_X_



// Input: V = 4, edges = [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 4]]

// Output: 6

// Explanation: 

// Edges included in the MST:

// [0, 1, 1] with weight 1

// [1, 2, 2] with weight 2

// [2, 3, 3] with weight 3

// The total weight of the MST is 1 + 2 + 3 = 6. These edges form a spanning tree that connects all vertices (0, 1, 2, 3) with the minimum possible total edge weight, satisfying the MST properties.


https://static.takeuforward.org/content/ProblemSetter-TRzOGiy0


// Input: V = 3, edges = [[0, 1, 5], [1, 2, 10], [2,0,15]]

// Output: 15

// Explanation: 

// Edges included in the MST:

// [0, 1, 5] with weight 5

// [1, 2, 10] with weight 10

// The total weight of the MST is 5+10 = 15

// Input: V = 4, edges = [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 4]]

// Output:
// 7
// 6
// 8
// 5

// Submit
// Constraints:
// 2 ≤ V ≤ 103
// V-1 ≤ E ≤ 104
// 1 ≤ w ≤ 105

// Similar Problems

// Hint 1
// Sort edges in ascending order of weight. Use Disjoint Set (Union-Find with Path Compression & Union by Rank) to keep track of connected components. Iterate over sorted edges. If an edge does not form a cycle, include it in the MST and merge the components. If V-1 edges have been included, stop (MST is complete). Return the sum of MST edge weights.

// Hint 2
// Use a priority queue (min-heap) to always expand the lightest edge connected to the MST. Maintain a visited set and a cost array to track the cheapest edge connecting each vertex to the MST. Extract the minimum-weight edge and expand the MST iteratively until all vertices are included. Return the sum of MST edge weights.




//Prim's Algorithm


https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Find%20the%20MST%20weight/1.drawio%20(1).png-XjRq7c-w
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Find%20the%20MST%20weight/2.drawio%20(2).png-y7Dxxfok
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Find%20the%20MST%20weight/3.drawio%20(1).png-SzCQ3vEH
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Find%20the%20MST%20weight/4.drawio%20(1).png-SJwfbgJe
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Find%20the%20MST%20weight/5.drawio%20(1).png-PZ2WldVE


// Minimum Heap Implementation
class MinHeap {
    constructor() {
        this.heap = [];
    }

    insert(key, value) {
        this.heap.push({ key, value });
        this.bubbleUp();
    }

    bubbleUp() {
        let index = this.heap.length - 1;
        while (index > 0) {
            let element = this.heap[index];
            let parentIndex = Math.floor((index - 1) / 2);
            let parent = this.heap[parentIndex];
            if (parent.key <= element.key) break;
            this.heap[index] = parent;
            this.heap[parentIndex] = element;
            index = parentIndex;
        }
    }

    extractMin() {
        const min = this.heap[0];
        const end = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = end;
            this.sinkDown(0);
        }
        return min;
    }

    sinkDown(index) {
        const length = this.heap.length;
        const element = this.heap[index];
        while (true) {
            let leftChildIndex = 2 * index + 1;
            let rightChildIndex = 2 * index + 2;
            let leftChild, rightChild;
            let swap = null;

            if (leftChildIndex < length) {
                leftChild = this.heap[leftChildIndex];
                if (leftChild.key < element.key) {
                    swap = leftChildIndex;
                }
            }

            if (rightChildIndex < length) {
                rightChild = this.heap[rightChildIndex];
                if (
                    (swap === null && rightChild.key < element.key) ||
                    (swap !== null && rightChild.key < leftChild.key)
                ) {
                    swap = rightChildIndex;
                }
            }

            if (swap === null) break;
            this.heap[index] = this.heap[swap];
            this.heap[swap] = element;
            index = swap;
        }
    }

    isEmpty() {
        return this.heap.length === 0;
    }
}

class Solution {

    // Function to get the sum of weights of edges in MST
    spanningTree(V, adj) {
        
        // Min-Heap to store pair of {edge, node}
        const pq = new MinHeap();
        
        // Visited array
        const visited = new Array(V).fill(false);
        
        // Push any arbitrary initial node
        pq.insert(0, 0);
        
        // To store the weight of MST
        let sum = 0;
        
        // Until the priority queue is not empty
        while (!pq.isEmpty()) {
            
            // Get the pair with minimum edge
            const p = pq.extractMin();
            
            const node = p.value; // Get the node
            const wt = p.key; // Get the edge weight
            
            /* If the node is already visited, 
            skip the iteration */
            if (visited[node]) continue;
            
            // Otherwise, mark the node as visited
            visited[node] = true;
            
            // Update the weight of MST
            sum += wt;
            
            // Traverse all the edges of the node
            adj[node].forEach(it => {
                
                // Get the adjacent node
                const adjNode = it[0];
                
                // Get the edge weight
                const edgeWt = it[1];
                
                /* Add the pair to min-heap if 
                the node is not visited already */
                if (!visited[adjNode]) {
                    pq.insert(edgeWt, adjNode);
                }
            });
        }
        
        // Return the weight of MST
        return sum;
    }
}

const V = 4;
const edges = [
    [0, 1, 1],
    [1, 2, 2],
    [2, 3, 3],
    [0, 3, 4]
];

// Forming the adjacency list from edges
const adj = Array.from({ length: V }, () => []);
edges.forEach(it => {
    const [u, v, wt] = it;
    adj[u].push([v, wt]);
    adj[v].push([u, wt]);
});

// Creating instance of Solution class
const sol = new Solution();

/* Function call to get the sum 
of weights of edges in MST */
const ans = sol.spanningTree(V, adj);

console.log("The sum of weights of edges in MST is:", ans);


// Complexity Analysis:
// Time Complexity: O(ElogE) (where E is the number of edges in the graph)
// In the worst case, the min-heap will store all the E edges, and insertion operation on the min-heap takes O(logE) time taking overall O(ElogE) time.

// Space Complexity: O(E + V) (where V is the number of nodes in the graph)
// The min-heap will store all edges in worst-case taking O(E) space and the visited array takes O(V) space.



//Kruskasl's algorithm






class DisjointSet {
    /* To store the ranks, parents and 
    sizes of different set of vertices */
    constructor(n) {
        this.rank = Array(n + 1).fill(0);
        this.parent = Array.from(
            {length: n + 1}, 
            (_, i) => i
        );
        this.size = Array(n + 1).fill(1);   
    }
    
    // Function to find ultimate parent
    findUPar(node) {
        if (node === this.parent[node])
            return node;
        return this.parent[node] = 
            this.findUPar(this.parent[node]);
    }
    
    // Function to implement union by rank
    unionByRank(u, v) {
        const ulp_u = this.findUPar(u);
        const ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.rank[ulp_u] < this.rank[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
        } else if (this.rank[ulp_v] < this.rank[ulp_u]) {
            this.parent[ulp_v] = ulp_u;
        } else {
            this.parent[ulp_v] = ulp_u;
            this.rank[ulp_u]++;
        }
    }
    
    // Function to implement union by size
    unionBySize(u, v) {
        const ulp_u = this.findUPar(u);
        const ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.size[ulp_u] < this.size[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
            this.size[ulp_v] += this.size[ulp_u];
        } else {
            this.parent[ulp_v] = ulp_u;
            this.size[ulp_u] += this.size[ulp_v];
        }
    }
}

// Solution class
class Solution {
    // Function to get the sum of weights of edges in MST
    spanningTree(V, adj) {
        
        // To store the edges
        const edges = [];
        
        // Getting all edges from adjacency list
        for (let i = 0; i < V; i++) {
            for (const it of adj[i]) {
                const v = it[0]; // Node v
                const wt = it[1]; // edge weight
                const u = i; // Node u
                edges.push([wt, u, v]);
            }
        }
        
        // Creating a disjoint set of V vertices
        const ds = new DisjointSet(V);
        
        // Sorting the edges based on their weights
        edges.sort((a, b) => a[0] - b[0]);
        
        // To store the sum of edges in MST
        let sum = 0;
        
        // Iterate on the edges
        for (const it of edges) {
            const wt = it[0]; // edge weight
            const u = it[1]; // First node
            const v = it[2]; // Second node
            
            // Join the nodes if not in the same set 
            if (ds.findUPar(u) !== ds.findUPar(v)) {
                
                // Update the sum of edges in MST
                sum += wt;
                
                // Unite the nodes 
                ds.unionBySize(u, v);
            }
        }
        
        // Return the computed sum
        return sum;
    }
}

const main = () => {
    const V = 4;
    const edges = [
        [0, 1, 1],
        [1, 2, 2],
        [2, 3, 3],
        [0, 3, 4]
    ];
    
    // Forming the adjacency list from edges
    const adj = Array.from({length: V}, () => []);
    for (const it of edges) {
        const u = it[0];
        const v = it[1];
        const wt = it[2];
        
        adj[u].push([v, wt]);
        adj[v].push([u, wt]);
    }
    
    // Creating instance of Solution class
    const sol = new Solution();
    
    /* Function call to get the sum of 
    weights of edges in MST */
    const ans = sol.spanningTree(V, adj);
    
    console.log("The sum of weights of edges in MST is:", ans);
}

main();



// Complexity Analysis:
// Time Complexity: O(V+E) + O(ElogE) + O(E*4α*2) (where V and E are the numbers of nodes and edges in the graph)

// Extracting edges from adjacency list takes O(V+E) time.
// Sorting the edges takes O(ElogE) time.
// In the worst case, all the edges are iterated and added to the disjoint set. The find parent and union operation takes 4α time making overall time complexity as O(E*4α*2).
// Space Complexity: O(V+E)

// Storing the edges take O(E) space.
// The disjoint set on V vertices take O(V) space due to parent, rank/size arrays.