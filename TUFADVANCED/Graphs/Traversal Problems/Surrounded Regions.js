// Surrounded Regions
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a matrix mat of size N x M where every element is either ‘O’ or ‘X’. Replace all ‘O’ with ‘X’ that is surrounded by ‘X’. An ‘O’ (or a set of ‘O’) is considered to be surrounded by ‘X’ if there are ‘X’ at locations just below, above, left, and right of it.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-sA3BL8cs
// Input: mat = [ ["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "X", "O", "X"], ["X", "O", "X", "X"] ]

// Output: [ ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "O", "X", "X"] ]

// Explanation:

https://static.takeuforward.org/content/ProblemSetter-jd2Z8EHv

// The 'O' cells at positions (1,1), (1,2), (2,2), and (3,1) are surrounded by 'X' cells in all directions (horizontally and vertically).

// However, the 'O' region at (3,1) is adjacent to an edge of the board, so it cannot be completely surrounded by 'X' cells. Therefore, it remains unchanged.

// Input: mat = [ ["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"] ]

// Output: [ ["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"] ]

// Explanation: The only 'O' cell at position (1,1) is completely surrounded by 'X' cells in all directions (horizontally and vertically). Hence, it is replaced with 'X' in the output.

// Input: mat = [ ["X", "X", "X", "O"], ["X", "X", "X", "X"], ["O", "X", "X", "X"], ["X", "X", "X", "X"] ]

// Output:
// [ ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['O', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'] ]
// [ ['X', 'X', 'X', 'O'], ['X', 'X', 'X', 'X'], ['O', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'] ]
// [ ['X', 'X', 'X', 'O'], ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'] ]
// [ ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'] ]

// Submit
// Constraints:
//   N == mat.length
//   M == mat[i].length
//   1 <= N, M <= 300
//   mat[i][j] is 'X' or 'O'.

// Similar Problems

// Hint 1
// Start from all 'O's on the boundary (first & last row, first & last column). Use DFS or BFS to mark all connected 'O's as safe (e.g., change them to -1 temporarily).

// Hint 2
// "Traverse the grid again: Convert remaining 'O's to 'X' (they are enclosed). Convert marked -1 back to 'O
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/1.png-cOPYzwTt
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/2.png-30OTkaqn
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/3.png-UynfTvFv
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/4.png-n8tycp6P
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/5.png-H_jIG2xV
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/6.png-18uP9UMd
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/7.png-hArAQ2Hr
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/8.png-kFG5EknZ
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/9.png-V5dhTw2k
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/10.png-teyhZXG9
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Surrounded%20Regions/image-11-VDnfElsu




class Solution {
    constructor() {
        // DelRow and delCol for neighbors
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, 1, 0, -1];
    }
    
    /* Helper Function to check if 
    a cell is within boundaries */
    isValid(i, j, n, m) {
        // Return false if cell is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        // Return true if cell is valid
        return true;
    }
    
    // Recursive function to perform DFS
    dfs(row, col, vis, mat, n, m) {
        // Mark the node as visited
        vis[row][col] = true;
        
        // Check the 4 neighbors
        for (let i = 0; i < 4; i++) {
            // Determine coordinates of new cell
            let nRow = row + this.delRow[i];
            let nCol = col + this.delCol[i];
            
            // If an unvisited, valid cell contains 'O'
            if (this.isValid(nRow, nCol, n, m) && 
                mat[nRow][nCol] === 'O' && 
                !vis[nRow][nCol]) {

                // Recursive DFS traversal
                this.dfs(nRow, nCol, vis, mat, n, m);
            }
        }
    }
    
    // Function to replace surrounded 'O's with 'X's
    fill(mat) {
        // Determine the dimensions of matrix
        let n = mat.length;
        let m = mat[0].length;
        
        // Visited array
        let vis = Array.from(
            { length: n }, 
            () => Array(m).fill(false)
        );
        
        // Traverse the boundaries
        
        // Traversal for boundary rows
        for (let j = 0; j < m; j++) {
            // Check for unvisited 'O's in boundary rows
            
            // First row
            if (!vis[0][j] && mat[0][j] === 'O') {
                // Start DFS traversal from current node
                this.dfs(0, j, vis, mat, n, m);
            }
            
            // Last row
            if (!vis[n - 1][j] && mat[n - 1][j] === 'O') {
                // Start DFS traversal from current node
                this.dfs(n - 1, j, vis, mat, n, m);
            }
        }
        
        // Traversal for boundary columns
        for (let i = 0; i < n; i++) {
            // Check for unvisited 'O's in boundary columns
            
            // First column
            if (!vis[i][0] && mat[i][0] === 'O') {
                // Start DFS traversal from current node
                this.dfs(i, 0, vis, mat, n, m);
            }
            
            // Last column
            if (!vis[i][m - 1] && mat[i][m - 1] === 'O') {
                // Start DFS traversal from current node
                this.dfs(i, m - 1, vis, mat, n, m);
            }
        }
        
        // Traverse the matrix and convert the unvisited 'O's into 'X'
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                // Check for unvisited 'O's
                if (mat[i][j] === 'O' && !vis[i][j]) {
                    mat[i][j] = 'X';
                }
            }
        }
        
        // Return the updated matrix
        return mat;
    }
}

// Input matrix
let mat = [
    ['X', 'X', 'X', 'X'], 
    ['X', 'O', 'O', 'X'],
    ['X', 'X', 'O', 'X'],
    ['X', 'O', 'X', 'X']
];

// Creating an instance of Solution class
let sol = new Solution();

// Function call to replace surrounded 'O's with 'X's
let ans = sol.fill(mat);

// Output
console.log("The updated matrix is:");
for (let row of ans) {
    console.log(row.join(" "));
}





// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of matrix)

// In the worst case, when all the elements in the matrix will be 'O', DFS call will be made for O(N*M) cells, and for each cell traversing its 4 neighbors will contribute to O(4*N*M) time.
// Traversal of boundary (rows and columns) takes O(N+M) time.
// Traversal of matrix to update the unvisited 'O' takes O(N*M) time.
// Hence, O(4*N*M) + O(N+M) + O(N*M) contribute to overall O(N*M) time.
// Space Complexity: O(N*M)
// O(N*M) for visited array, and O(N*M) as recursive stack space for DFS traversal in worst case.