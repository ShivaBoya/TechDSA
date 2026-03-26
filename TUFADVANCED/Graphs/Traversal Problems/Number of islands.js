// Number of islands
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a grid of size N x M (N is the number of rows and M is the number of columns in the grid) consisting of '0's (Water) and ‘1's(Land). Find the number of islands.

// An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically or diagonally i.e., in all 8 directions.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-cQJHsEaI


// Input: grid = [ ["1", "1", "1", "0", "1"], ["1", "0", "0", "0", "0"], ["1", "1", "1", "0", "1"], ["0", "0", "0", "1", "1"] ]

// Output: 2

// Explanation: This grid contains 2 islands. Each '1' represents a piece of land, and the islands are formed by connecting adjacent lands horizontally or vertically. Despite some islands having a common edge, they are considered separate islands because there is no land connectivity in any of the eight directions between them. Therefore, the grid contains 2 islands.

// Input: grid = [ ["1", "0", "0", "0", "1"], ["0", "1", "0", "1", "0"], ["0", "0", "1", "0", "0"], ["0", "1", "0", "1"," 0"] ]

// Output: 1

// Explanation: In the given grid, there's only one island as all the '1's are connected either horizontally, vertically, or diagonally, forming a single contiguous landmass surrounded by water on all sides.

// Input: grid = [ ["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"] ]

// Output:
// 1
// 2
// 4
// 3

// Submit
// Constraints:
// ·  N == grid.length

// ·  M == grid[i].length

// ·  1 <= N, M <= 300

// ·  grid[i][j] is '0' or '1'.


// Similar Problems

// Hint 1
// "DFS (Recursive or Stack-based Iterative): Start from an unvisited '1', mark all reachable '1's as visited using DFS. Each DFS call marks an entire island. BFS (Queue-based): Similar to DFS, but uses a queue to explore all connected lands level by level."

// Hint 2
// "Treat each '1' as an initially separate set. Merge adjacent '1' cells into one connected component using Union-Find. The number of unique components after merging gives the number of islands."

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/nieghbors-PCKbhKGS


//Dry run
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/givenMatrix-DixN20ob


https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/1.png-flORUeXo
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/2.png-G4oBFz-N
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/3.png-gfLd9_hI
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/4.png-Vm7gf6By
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/5.png-w97WAV07
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/6.png-yPLCebOD
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/7.png-MVUbvqF8
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/8.png-M4LJ3ZMq
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/9.png-URuS4q2X
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/10.png-dwEku1h-
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/11-83Er2daj

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Number%20of%20islands/givenMartix-yBFPI9WI
class Solution {
    /* Function to determine if the cell
    is valid (within grid's boundaries) */
    isValid(i, j, n, m) {
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        
        // Return true if cell is valid
        return true;
    }    
    
    bfs(i, j, vis, grid) {
        // mark it visited
        vis[i][j] = true;
        
        // Queue required for BFS traversal
        let q = [];
        
        // push the node in queue
        q.push([i, j]); 
        
        // Dimensions of grid
        let n = grid.length; 
        let m = grid[0].length; 
        
        // Until the queue becomes empty
        while (q.length > 0) {
            // Get the cell from queue
            let cell = q.shift();
            
            // Determine it's row & column
            let row = cell[0];
            let col = cell[1];
            
            // Traverse the 8 neighbours
            for (let delRow = -1; delRow <= 1; delRow++) {
                for (let delCol = -1; delCol <= 1; delCol++) {
                    // Coordinates of new cell
                    let newRow = row + delRow;
                    let newCol = col + delCol;
                    
                    /* Check if the new cell is valid,
                    unvisited, and a land cell*/
                    if (this.isValid(newRow, newCol, n, m) 
                        && grid[newRow][newCol] == '1'
                        && !vis[newRow][newCol]) {
                            
                        // Mark the node as visited
                        vis[newRow][newCol] = true;
                            
                        // Push new cell in queue
                        q.push([newRow, newCol]);
                    }
                }
            }
        }
    }
    /* Function to find the number
        of islands in given grid*/ 
    numIslands(grid) {
        // Size of the grid
        let n = grid.length;
        let m = grid[0].length;
        
        // Visited array
        let vis = Array.from({ length: n }, () => Array(m).fill(false));
        
        // To store the count of islands
        let count = 0;
        
        // Traverse the grid
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                
                /* If not visited and is a 
                land, start a new traversal */
                if (!vis[i][j] && grid[i][j] == '1') {
                    count++; 
                    this.bfs(i, j, vis, grid);        
                }
            }
        }
        
        return count;
    }
}

// Main function to test the solution
(function() {
    let grid = [
        ['1', '1', '1', '0', '1'],
        ['1', '0', '0', '0', '0'],
        ['1', '1', '1', '0', '1'],
        ['0', '0', '0', '1', '1']
    ];
    
    /* Creating an instance of 
    Solution class */
    let sol = new Solution();
    
    /* Function call to find the 
    number of islands in given grid*/
    let ans = sol.numIslands(grid);
    
    console.log("The total islands in given grids are:", ans);
})();





// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of the grid)

// Running a nested loop to traverse every cell of grid takes O(N*M) time.
// In total, the traversal will be