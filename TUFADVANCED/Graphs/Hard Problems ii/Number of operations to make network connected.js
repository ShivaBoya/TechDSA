// Number of operations to make network connected
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a graph with n vertices and m edges. The graph is represented by an array Edges, where Edge[i] = [a, b] indicates an edge between vertices a and b. One edge can be removed from anywhere and added between any two vertices in one operation. Find the minimum number of operations that will be required to make the graph connected. If it is not possible to make the graph connected, return -1.


// Examples:
// Input : n = 4, Edge =[ [0, 1], [ 0, 2], [1, 2]]


https://static.takeuforward.org/content/ProblemSetter-c_c-xpxh




// Output: 1

// Explanation: We need a minimum of 1 operation to make the two components connected. We can remove the edge (1,2) and add the edge between node 2 and node 3 like the following:



https://static.takeuforward.org/content/ProblemSetter-MYcPKA8W

// Input: n = 9, Edge = [[0,1],[0,2],[0,3],[1,2],[2,3],[4,5],[5,6],[7,8]]




https://static.takeuforward.org/content/ProblemSetter-x5J1qwFb


// Output: 2

// Explanation: We need a minimum of 2 operations to make the two components connected. We can remove the edge (0,2) and add the edge between node 3 and node 4 and we can remove the edge (0,3) and add it between nodes 6 and 8 like the following:

https://static.takeuforward.org/content/ProblemSetter-SJts6v0p



// Input: n = 4, Edge =[[0, 1]]

// Output:
// 0
// 3
// 4
// -1

// Submit
// Constraints:
//   1 <= n <= 104
//   1 <= Edge.length <= 104
//   Edge[i].length == 2

// Hint 1
// "The problem can be solved using Disjoint Set Union (DSU) / Union-Find: Find the number of connected components. If we have c components, at least c-1 edge moves are needed to connect them."

// Hint 2
// "Initialize a Union-Find data structure for n nodes. Union all edges and track the number of connected components. Count the number of extra edges that can be moved. If the number of extra edges is at least c-1, return c-1; otherwise, return -1."




https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Number%20of%20operations%20to%20make%20network%20connected/-A4xchnMP




class DisjointSet {
    /* To store the ranks, parents and 
    sizes of different set of vertices */
    constructor(n) {
        this.rank = new Array(n + 1).fill(0);
        this.parent = new Array(n + 1);
        this.size = new Array(n + 1).fill(1);
        for (let i = 0; i <= n; i++) {
            this.parent[i] = i;
        }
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
        let ulp_u = this.findUPar(u);
        let ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.rank[ulp_u] < this.rank[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
        }
        else if (this.rank[ulp_v] < this.rank[ulp_u]) {
            this.parent[ulp_v] = ulp_u;
        }
        else {
            this.parent[ulp_v] = ulp_u;
            this.rank[ulp_u]++;
        }
    }

    // Function to implement union by size
    unionBySize(u, v) {
        let ulp_u = this.findUPar(u);
        let ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.size[ulp_u] < this.size[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
            this.size[ulp_v] += this.size[ulp_u];
        }
        else {
            this.parent[ulp_v] = ulp_u;
            this.size[ulp_u] += this.size[ulp_v];
        }
    }
}

// Solution class
class Solution {

    /* Function to get the number of 
    operations to make network connected */
    solve(n, Edge) {

        // Get the number of edges
        const size = Edge.length;

        /* Return -1 if connecting all 
        vertices is not possible */
        if (size < n - 1) return -1;

        // Disjoint Set data structure
        const ds = new DisjointSet(n);

        // Add all the edges in the set
        for (let i = 0; i < size; i++) {
            ds.unionByRank(Edge[i][0], Edge[i][1]);
        }

        // To store count of required edges
        let count = 0;

        // Finding the number of components
        for (let i = 0; i < n; i++) {
            if (ds.parent[i] === i) count++;
        }

        // Return the result
        return count - 1;
    }
}

// Creating instance of Solution class
const sol = new Solution();

/* Function call to get the number of 
 operations to make network connected */
const n = 4;
const Edge = [
    [0, 1],
    [0, 2],
    [1, 2]
];
const ans = sol.solve(n, Edge);

console.log("The number of operations to make network connected is:", ans);


// Complexity Analysis:
// Time Complexity: O(N+M) (where N and M represent the number of vertices and edges in the graph)
// Adding all M edges to the disjoint set takes O(M) time, and finding the number of components in the graph by finding unique ultimate parent node takes O(N) time.

// Space Complexity: O(N)
// The Disjoint Set data structure uses the parent and size/rank arrays of O(N) size each to perform the Union operation and to find the Ultimate parent.