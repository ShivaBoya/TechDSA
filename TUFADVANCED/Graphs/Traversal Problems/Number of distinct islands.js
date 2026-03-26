// Number of distinct islands
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a boolean 2D matrix grid of size N x M. Find the number of distinct islands where a group of connected 1s (horizontally or vertically) forms an island. Two islands are considered to be same if and only if one island is equal to another (not rotated or reflected).


// Examples:
// Input: grid = [[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1],[0, 0, 0, 1, 1]]

// Output: 1

// Explanation:
https://static.takeuforward.org/content/ProblemSetter-uZ6QFTmg




// Same colored islands are equal. We have 2 equal islands, so we have only 1 distinct island.

// Input: grid = [[1, 1, 0, 1, 1], [1, 0, 0, 0, 0], [0, 0, 0, 0, 1],[1, 1, 0, 1, 1]]

// Output: 3

// Explanation:

https://static.takeuforward.org/content/ProblemSetter-Mz_brmnT

// Same colored islands are equal. We have 4 islands, but 2 of them are equal, So we have 3 distinct islands..

// Input: grid = [[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 0, 0],[0, 0, 0, 1, 1]]

// Output:
// 2
// 1
// 3
// 4

// Submit
// Constraints:
//   1 <= N, M <= 500
//   grid[i][j] == 0 or 1

// Similar Problems

// Hint 1
// Think of an island as a set of movements starting from its first (top-left) cell. You can record the relative movement path (e.g., "down", "up", "left", "right") during DFS or BFS traversal to uniquely describe the shape of the island.

// Hint 2
// At the end of each island traversal, add the recorded path (serialized shape) to a set. Since a set only stores unique elements, its size at the end will represent the number of distinct island
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20distinct%20islands/1.png-oNbCcilg
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20distinct%20islands/2.png-knuuZx2o
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20distinct%20islands/3.png--rSp9sd0

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20distinct%20islands/4.png-2Mrncm7-
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20distinct%20islands/5.png-qhNGG3Ud
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20distinct%20islands/6.png-XaDsDDJL


class Solution {
    constructor() {
        // DelRow and delCol for neighbors
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, -1, 0, 1];
    }
  
    /* Helper function to check if a 
    cell is within boundaries */
    isValid(i, j, n, m) {
        // Return false if cell is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        // Return true if cell is valid
        return true;
    }
    
    // Function for DFS traversal of island
    dfs(row, col, grid, visited, path, base_row, base_col) {
        // Get the dimensions of grid
        const n = grid.length;
        const m = grid[0].length;
        
        // add relative position of current 
        // cell with respect to the base cell
        path.push([row - base_row, col - base_col]);
        
        // Traverse the 4 neighbors
        for (let i = 0; i < 4; i++) {
            // Get coordinates of new cell
            const nRow = row + this.delRow[i];
            const nCol = col + this.delCol[i];
            
            // Traverse unvisited, valid, land cell
            if (this.isValid(nRow, nCol, n, m) && grid[nRow][nCol] === 1 && !visited[nRow][nCol]) {
                // Mark the cell as visited
                visited[nRow][nCol] = true;
                // Recursively call DFS for the new cell
                this.dfs(nRow, nCol, grid, visited, path, base_row, base_col);
            }
        }
        
        // Return after all neighbors are explored
        return;
    }
    
    /* Function to count the count of
    distinct islands in the given grid */
    countDistinctIslands(grid) {
        // Get the dimensions of grid
        const n = grid.length;
        const m = grid[0].length;
        
        // 2-D Visited array
        const visited = Array.from({ length: n }, () => Array(m).fill(false));
        
        // Set to store traversal of unique islands
        const st = new Set();
        
        // Traverse the grid
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                // Start BFS traversal if an 
                // unvisited land cell is found
                if (grid[i][j] === 1 && !visited[i][j]) {
                    // Mark the cell as visited
                    visited[i][j] = true;
                    // To store the path of cells
                    const path = [];
                    // Start DFS traversal from the cell
                    this.dfs(i, j, grid, visited, path, i, j);
                    // Add the path of explored island to the set
                    st.add(JSON.stringify(path));
                }
            }
        }
        
        return st.size;
    }
}

// Example usage
const grid = [
    [1, 1, 0, 1, 1], 
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1],
    [1, 1, 0, 1, 1]
];

// Creating an instance of Solution class
const sol = new Solution();

// Function to count the count of distinct islands in the given grid
const ans = sol.countDistinctIslands(grid);

// Output
console.log("The count of distinct islands in the given grid is:", ans);





// Complexity Analysis:
// Time Complexity: O(N*M*log(N*M)) (where N and M are dimensions of grid)

// In the worst case, the DFS call will be made for N*M cells taking O(N*M) time.
// In worst case, the set will store O(N*M) entries that takes O(N*M*log(N*M)) time.
// Space Complexity: O(N*M)
// The visited array takes O(N*M) space and the set will store a maximum of O(N*M) cells.
