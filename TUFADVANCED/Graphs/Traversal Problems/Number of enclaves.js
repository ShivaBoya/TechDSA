// Number of enclaves
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an N x M binary matrix grid, where 0 represents a sea cell and 1 represents a land cell. A move consists of walking from one land cell to another adjacent (4-directionally) land cell or walking off the boundary of the grid. Find the number of land cells in the grid for which we cannot walk off the boundary of the grid in any number of moves.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-BX7diqs5

// Input: grid = [[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]

// Output: 3

// Explanation:
https://static.takeuforward.org/content/ProblemSetter-4DMweAfF
https://static.takeuforward.org/content/ProblemSetter-JKtYrVqX

// The highlighted cells represents the land cells.



// Input: grid = [[0, 0, 0, 1],[0, 0, 0, 1], [0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]

// Output:3

// Explanation:
https://static.takeuforward.org/content/ProblemSetter-zgfKADbg


// The highlighted cells represents the land cells.

// Input: grid = [[0, 0, 0, 1], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]

// Output:
// 4
// 3
// 5
// 2

// Submit
// Constraints:
//   1 <= N, M <= 500
//   grid[i][j] == 0 or 1

// Hint 1
// "The binary matrix represents an implicit graph, where each land cell is a node. Water cells (0) act as barriers, preventing movement. Boundary-connected land cells (1s) are not enclosed, so we must exclude them."

// Hint 2
// "Use a visited array to track explored land cells. Alternatively, modify the grid in-place by converting boundary-connected land (1s) to -1 or some marker."

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/1.png-TrNA9H_Z
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/2.png-1iazmdl6
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/3.png-O2dwYq68
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/4.png-g3yJYj_R
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/5.png-JqCauIi1
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/6.png-RF6_Qkc3
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/7.png-cfE76DSL
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/8.png-rrU4-qzZ
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20enclaves/9.png-dOinTVPx

class Solution {
    constructor() {
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, 1, 0, -1];
    }
    
    /* Helper Function to check if a 
    cell is within boundaries */
    isValid(i, j, n, m) {
        
        // Return false if cell is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        
        // Return true if cell is valid
        return true;
    }
    
    // Function to perform BFS traversal 
    bfs(grid, q, vis) {
        
        // Getting the dimensions of image
        let n = grid.length;
        let m = grid[0].length; 
        
        // Until the queue is empty
        while (q.length > 0) {
            // Get the cell from queue
            let cell = q.shift();
            
            // Get its coordinates
            let row = cell[0];
            let col = cell[1];
            
            // Traverse its 4 neighbors
            for (let i = 0; i < 4; i++) {
                
                // Coordinates of new cell
                let nRow = row + this.delRow[i]; 
                let nCol = col + this.delCol[i]; 
                
                /* check for valid, unvisited 
                and land cells */
                if (this.isValid(nRow, nCol, n, m) && 
                    grid[nRow][nCol] === 1 && 
                    vis[nRow][nCol] === false) {
                    
                    /* Mark the new cell as visited
                    and add it to the queue */
                    vis[nRow][nCol] = true;
                    q.push([nRow, nCol]);
                }
            }
        }
    }
    
    // Function to find number of enclaves 
    numberOfEnclaves(grid) {
        
        // Get the dimensions of grid
        let n = grid.length;
        let m = grid[0].length;
        
        // Queue for BFS traversal
        let q = [];
        
        // Visited array
        let vis = Array.from(
            { length: n }, 
            () => Array(m).fill(false));
        
        /* Traverse the grid and add 
        the border land cells to queue */
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                
                /* If the land cell is at
                border, add it to queue */
                if ((i === 0 || i === n-1 ||
                     j === 0 || j === m-1) &&
                    grid[i][j] === 1) {
                    
                    vis[i][j] = true;
                    q.push([i, j]);
                }
            }
        }
       
        /* Perform the bfs traversal 
        from border land cells */
        this.bfs(grid, q, vis);
        
        // Count to store number of enclaves
        let count = 0;
        
        // Traverse the grid
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                
                /* If cell is a land cell and
                 unvisited, update the count */
                if (grid[i][j] === 1 && !vis[i][j])
                    count++;
            }
        }
        
        // Return count as answer
        return count;
    }
}

// Example usage
let grid = [
    [0, 0, 0, 1], 
    [1, 0, 1, 0], 
    [0, 0, 1, 0], 
    [0, 0, 0, 0]
];

// Creating an instance of 
// Solution class
let sol = new Solution();

// Function call to get number of enclaves
let ans = sol.numberOfEnclaves(grid);

console.log("The number of enclaves in given grid are:", ans);





// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of image)

// In the worst case, all the cell will have land, and BFS call will be made for (N*M) nodes.
// For every cell, its four neighbors are traversed, taking O(4*N*M) time.
// Space Complexity: O(N*M)

// Visited array takes O(N*M) space.
// In worst scenario, the queue takes up O(N*M) space.