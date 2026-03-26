// Number of islands II
// 100
// Hard
// Companies
// Hint
// IFQ
// Given n, m denoting the row and column of the 2D matrix, and an array A of size k denoting the number of operations. Matrix elements are 0 if there is water or 1 if there is land. Originally, the 2D matrix is all 0 which means there is no land in the matrix. The array has k operator(s) and each operator has two integers A[i][0], A[i][1] means that you can change the cell matrix[A[i][0]][A[i][1]] from sea to island. Return how many islands are there in the matrix after each operation.

https://static.takeuforward.org/content/ProblemSetter-LfUoJCTR

// The answer array will be of size k.


// Examples:
// Input: n = 4, m = 5, k = 4, A = [[1,1],[0,1],[3,3],[3,4]] 

// Output: [1, 1, 2, 2]

// Explanation: The following illustration is the representation of the operation:



// Input: n = 4, m = 5, k = 12, A = [[0,0],[0,0],[1,1],[1,0],[0,1],[0,3],[1,3],[0,4], [3,2], [2,2],[1,2], [0,2]] 

// Output: [1, 1, 2, 1, 1, 2, 2, 2, 3, 3, 1, 1] 

// Explanation: If we follow the process like in example 1, we will get the above result.

// Input: n = 2, m = 2, k = 4, A = [[0,0],[0,1],[1,0],[1,1]] 

// Output:
// [1, 1, 1, 2]
// [1, 1, 2, 1]
// [1, 2, 2, 2]
// [1, 1, 1, 1]

// Submit
// Constraints:
//   1 <= n, m <= 1000
//   1 <= k <= 104
//   0 <= A[i][0] < n
//   0 <= A[i][1] < m

// Similar Problems

// Hint 1
// Initialize a DSU structure with a parent and rank array to track connected components. Iterate through each operation in A[i]: Convert the given (row, col) from 0 → 1 (water → land). If already land, ignore the operation.

// Hint 2
// Check its 4 neighbors (up, down, left, right). If any neighbor is land, union them into the same island. Track the number of islands dynamically. Return the island count after each operation.



https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Number%20of%20islands%20II/1.drawio%20(1).png-Q_nUe6cD
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Number%20of%20islands%20II/2.drawio%20(1).png-H9O-fBg7
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Number%20of%20islands%20II/3.drawio%20(1).png-Fyw8XW0L
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Number%20of%20islands%20II/4.drawio%20(1).png-FV4Kbco9


class DisjointSet {
    /* To store the ranks, parents and 
    sizes of different set of vertices */
    constructor(n) {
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
}

// Solution class
class Solution {
    constructor() {
        // DelRow and delCol for neighbors
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, 1, 0, -1];
    }

    // Helper Function to check if a pixel is within boundaries
    isValid(i, j, n, m) {
        // Return false if pixel is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        // Return true if pixel is valid
        return true;
    }

    /* Function to return the number of 
    islands after each operation */
    numOfIslands(n, m, A) {
        // Disjoint set Data structure
        const ds = new DisjointSet(n * m);

        // Visited array
        const vis = Array.from(
            { length: n }, () => Array(m).fill(0)
        );

        // To store the count of islands
        let cnt = 0;

        // To store the result
        const ans = [];

        // Perform each operation
        for (const it of A) {
            const row = it[0]; // Row
            const col = it[1]; // Column

            /* If already a land cell, no 
            new islands will be formed */
            if (vis[row][col] === 1) {
                ans.push(cnt);
                continue;
            }

            // Make the cell as land
            vis[row][col] = 1;

            /* Increment the count considering 
            the land cell was alone */
            cnt++;

            // Check all the neighbors
            for (let ind = 0; ind < 4; ind++) {
                // Get the coordinates of cell
                const newRow = row + this.delRow[ind];
                const newCol = col + this.delCol[ind];

                // If the cell is a valid land cell
                if (this.isValid(newRow, newCol, n, m) && 
                    vis[newRow][newCol] === 1) {
                        
                    // Get the node and adjacent node number
                    const nodeNo = row * m + col;
                    const adjNodeNo = newRow * m + newCol;

                    // If not already connected, perform the union
                    if (ds.findUPar(nodeNo) !== ds.findUPar(adjNodeNo)) {
                        // Decrement count
                        cnt--;

                        // Perform the union
                        ds.unionBySize(nodeNo, adjNodeNo);
                    }
                }
            }

            /* Store the number of islands after current 
            operation in the result list */
            ans.push(cnt);
        }

        // Return the result
        return ans;
    }
}

// Main function
const main = () => {
    const n = 4;
    const m = 5;
    const k = 4;
    const A = [
        [1, 1],
        [0, 1],
        [3, 3],
        [3, 4]
    ];

    // Creating instance of Solution class
    const sol = new Solution();

    /* Function call to return the number of
    islands after each operation */
    const ans = sol.numOfIslands(n, m, A);

    // Output
    console.log("The number of islands after each operations are: ", ans.join(" "));
}

main();



// Complexity Analysis:
// Time Complexity: O(K*4ɑ)
// Each operation involves converting the sea cell to land cell and merging the nodes (if possible) taking an overall O(4ɑ) time. Since, there are a total of K operations, the overall time complexoty is O(K*4ɑ).

// Space Complexity: O(K) + O(N*M)
// The result list takes O(K) space. The visited array takes O(N*M) space and the Disjoint set uses parent and rank/size array storing all N*M nodes taking O(N*M) space.