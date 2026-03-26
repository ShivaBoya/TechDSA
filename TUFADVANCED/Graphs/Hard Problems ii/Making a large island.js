// Making a large island
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an n x n binary matrix grid, it is allowed to change at most one 0 to 1. A group of connected 1s forms an island, where two 1s are connected if they share one of their sides.



// Return the size of the largest island in the grid after applying this operation.


// Examples:
// Input: grid = [[1,0],[0,1]]

// Output: 3

// Explanation: We change any one 0 to 1 and connect two 1s, then we get an island with maximum area = 3.

// Input: grid = [[1,1],[1,1]]

// Output: 4

// Explanation: The largest island already exists with size 4.

// Input: grid = [[1,1],[1,0]]

// Output:
// 3
// 4
// 2
// 1

// Submit
// Constraints:
// 1 <= n <= 500
// 0 <= grid[i][j] <= 1 

// Hint 1
// "Label each island with a unique index using DFS and store its size in a hashmap {island_id: size}. For every 0 in the grid, check its adjacent 1s (up, down, left, right). The answer is the maximum size of any modified island. "

// Hint 2
// "Instead of running DFS/BFS for every possible 0 flip, we precompute all islands first and store their sizes. Each 0 can be flipped into 1, and we check how many distinct islands it connects to. The goal is to find a 0 that maximizes the total merged island size."
//Edge cases
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Making%20a%20large%20island/-04JbAvRs
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Making%20a%20large%20island/-yd1ZxFCY



https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Making%20a%20large%20island/1.drawio%20(1).png-yKfPYP6x
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Making%20a%20large%20island/2.drawio%20(1).png-N6Luu5p1
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Making%20a%20large%20island/3.drawio%20(1).png-b9qT7txD
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Making%20a%20large%20island/4.drawio%20(1).png-ZihhvtGc



class DisjointSet {
    // Constructor
    constructor(n) {
        /* To store the ranks, parents and 
        sizes of different set of vertices */
        this.rank = new Array(n + 1).fill(0);
        this.parent = new Array(n + 1).fill(0).map((_, i) => i);
        this.size = new Array(n + 1).fill(1);
    }

    // Function to find ultimate parent
    findUPar(node) {
        if (node === this.parent[node])
            return node;
        this.parent[node] = this.findUPar(this.parent[node]);
        return this.parent[node];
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

    getSize(node) {
        return this.size[this.findUPar(node)];
    }
}

// Solution class
class Solution {
    // DelRow and delCol for neighbors
    constructor() {
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, 1, 0, -1];
    }

    // Helper function to check if a pixel is within boundaries
    isValid(i, j, n) {
        // Return false if pixel is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= n) return false;
        // Return true if pixel is valid
        return true;
    }

    /* Function to add initial islands to 
    the disjoint set data structure */
    addInitialIslands(grid, ds, n) {
        // Traverse all the cells in the grid
        for (let row = 0; row < n; row++) {
            for (let col = 0; col < n; col++) {
                // If the cell is not land, skip
                if (grid[row][col] === 0) continue;

                // Traverse on all the neighbors
                for (let ind = 0; ind < 4; ind++) {
                    // Get the coordinates of neighbor
                    const newRow = row + this.delRow[ind];
                    const newCol = col + this.delCol[ind];

                    // If the cell is valid and a land cell
                    if (this.isValid(newRow, newCol, n) && grid[newRow][newCol] === 1) {
                        // Get the number for node
                        const nodeNo = row * n + col;
                        // Get the number for neighbor
                        const adjNodeNo = newRow * n + newCol;

                        /* Take union of both nodes as 
                        they are part of the same island */
                        ds.unionBySize(nodeNo, adjNodeNo);
                    }
                }
            }
        }
    }

    // Function to get the size of the largest island
    largestIsland(grid) {
        // Dimensions of grid
        const n = grid.length;

        // Disjoint set data structure
        const ds = new DisjointSet(n * n);

        // Function call to add initial islands in the disjoint set
        this.addInitialIslands(grid, ds, n);

        // To store the answer
        let ans = 0;

        // Traverse on the grid
        for (let row = 0; row < n; row++) {
            for (let col = 0; col < n; col++) {
                // If the cell is a land cell, skip
                if (grid[row][col] === 1) continue;

                /* Set to store the ultimate parents 
                of neighboring islands */
                const components = new Set();

                // Traverse on all its neighbors
                for (let ind = 0; ind < 4; ind++) {
                    // Coordinates of neighboring cell
                    const newRow = row + this.delRow[ind];
                    const newCol = col + this.delCol[ind];

                    if (this.isValid(newRow, newCol, n) && grid[newRow][newCol] === 1) {
                        
                        /* Perform union and store 
                        ultimate parent in the set */
                        const nodeNumber = newRow * n + newCol;
                        components.add(ds.findUPar(nodeNumber));
                    }
                }

                // To store the size of current largest island
                let sizeTotal = 0;

                // Iterate on all the neighboring ultimate parents
                for (const parent of components) {
                    // Update the size
                    sizeTotal += ds.getSize(parent);
                }

                // Store the maximum size of island
                ans = Math.max(ans, sizeTotal + 1);
            }
        }

        // Edge case
        for (let cellNo = 0; cellNo < n * n; cellNo++) {
            // Keep the answer updated
            ans = Math.max(ans, ds.getSize(cellNo));
        }

        // Return the answer
        return ans;
    }
}

// Main function to test the Solution class
(function main() {
    const grid = [
        [1, 0],
        [0, 1]
    ];

    // Creating instance of Solution class
    const sol = new Solution();

    // Function call to get the size of the largest island
    const ans = sol.largestIsland(grid);

    // Output
    console.log("The size of the largest island is: " + ans);
})();



// Complexity Analysis:
// Time Complexity: O(N2) Using nested loops, and within the loops, all the operations take constant time.

// Space Complexity: O(N2) The Disjoint set storing N2 nodes (cells) will take up 2*N2 space due to parent and size arrays.