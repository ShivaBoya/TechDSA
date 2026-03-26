// Distance of nearest cell having one
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a binary grid of N x M. Find the distance of the nearest 1 in the grid for each cell.



// The distance is calculated as |i1 - i2| + |j1 - j2|, where i1, j1 are the row number and column number of the current cell, and i2, j2 are the row number and column number of the nearest cell having value 1.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-RW6Xyxa0

// Input: grid = [ [0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1] ]

// Output: [ [1, 0, 0, 1], [0, 0, 1, 1], [1, 1, 0, 0] ]

// Explanation: 0's at (0,0), (0,3), (1,2), (1,3), (2,0) and (2,1) are at a distance of 1 from 1's at (0,1),(0,2), (0,2), (2,3), (1,0) and (1,1) respectively.
https://static.takeuforward.org/content/ProblemSetter-b0o2o0hT


// Input: grid = [ [1, 0, 1], [1, 1, 0], [1, 0, 0] ]

// Output: [ [0, 1, 0], [0, 0, 1], [0, 1, 2] ]

// Explanation: 0's at (0,1), (1,2), (2,1) and (2,2) are at a distance of 1, 1, 1 and 2 from 1's at (0,0),(0,2), (2,0) and (1,1) respectively.

// Input : grid = [ [0, 1], [1, 0] ]

// Output:
// [ [0, 1], [1, 0] ]
// [ [1, 1], [1, 1] ]
// [ [1, 0], [0, 1] ]
// [ [0, 0], [0, 0] ]

// Submit
// Constraints:
//   1 <= N, M <= 500
//   grid[i][j] == 0 or 1
// There is atleast one 1 in the grid

// Similar Problems

// Hint 1
// "All cells containing 1 are sources (starting points) in BFS. Push all 1s into a queue first with an initial distance of 0. Then, process BFS level by level, updating distances for 0s as they are visited."

// Hint 2
// "Maintain a distance matrix, initialized to ∞ for 0s and 0 for 1s. Update distances in BFS as we explore neighbors in 4 directions (up, down, left, right). Stop updating a cell if its current distance is already smaller than

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/1.png-siX6DKMR
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/2.png-Yo9jXxE1
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/3.png-383iI3kD
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/4.png-UanMSt73
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/5.png-utBbenTv
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/6.png-HBXPpFn1
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/7.png-Q8MigcYF
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Distance%20of%20nearest%20cell%20having%20one/8.png-LDxSo4kt


class Solution {
    constructor() {
        // delRow and delCol for neighbors
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, 1, 0, -1];
    }
    
    /* Helper Function to check if a 
    the cell is within boundaries */
    isValid(i, j, n, m) {
        
        // Return false if the cell is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        
        // Return true if the cell is valid
        return true;
    }
    
    /* Function to find the distance of the 
    nearest 1 in the grid for each cell. */
    nearest(grid) {
        
        // Determine the dimensions
        let n = grid.length;
        let m = grid[0].length;
        
        // visited and distance matrix
        let vis = Array.from(
            { length: n }, 
            () => Array(m).fill(0)
        );
        let dist = Array.from(
            { length: n }, 
            () => Array(m).fill(0)
        );
        
        // Queue to store the pair {coordinates, steps}
        let q = [];
        
        // Traverse the matrix
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                
                // Start BFS if the cell contains 1
                if (grid[i][j] === 1) {
                    q.push([[i, j], 0]);
                    vis[i][j] = 1;
                } else {
                    // mark unvisited 
                    vis[i][j] = 0;
                }
            }
        }
        
        // Traverse till the queue becomes empty
        while (q.length > 0) {
            
            // Determine the top of the queue
            let it = q.shift();
            
            // Determine the coordinates of the cell
            let row = it[0][0];
            let col = it[0][1];
            
            // Get the steps
            let steps = it[1];
            
            // Update the distance matrix
            dist[row][col] = steps;
            
            // Traverse the 4 neighbors
            for (let i = 0; i < 4; i++) {
                
                // Coordinates of new cell
                let nRow = row + this.delRow[i];
                let nCol = col + this.delCol[i];
                
                // Check for valid, unvisited cell
                if (this.isValid(nRow, nCol, n, m) 
                    && vis[nRow][nCol] === 0) {
                    
                    // Mark the cell as visited
                    vis[nRow][nCol] = 1;
                    q.push([[nRow, nCol], steps + 1]);
                }
            }
        }
        
        // return distance matrix
        return dist;
    }
}

let main = () => {
    let grid = [
        [0, 1, 1, 0], 
        [1, 1, 0, 0], 
        [0, 0, 1, 1]
    ];
    
    /* Creating an instance of 
    Solution class */
    let sol = new Solution();
    
    /* Function call to find the distance of  
    the nearest 1 in the grid for each cell. */
    let ans = sol.nearest(grid);
    
    let n = ans.length;
    let m = ans[0].length;
    
    // Output
    console.log("The distance of the nearest 1 in the grid for each cell is: ");
    for (let i = 0; i < n; i++) {
        let row = "";
        for (let j = 0; j < m; j++) {
            row += ans[i][j] + " ";
        }
        console.log(row.trim());
    }
}

main();




// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of grid)
// For the worst case, the BFS function will be called for (N x M) nodes, and for every node, we are traversing for 4 neighbors, so it will take O(N x M x 4) time.

// Space Complexity: O(N*M) The visited array and distance matrix will take O(N*M) space each, and the queue will store at maximum of O(N*M) cells (in case of grid having all cells as 1).