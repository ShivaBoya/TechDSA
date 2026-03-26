// Rotten Oranges
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an n x m grid, where each cell has the following values : 



// 2 - represents a rotten orange

// 1 - represents a Fresh orange

// 0 - represents an Empty Cell

// Every minute, if a fresh orange is adjacent to a rotten orange in 4-direction ( upward, downwards, right, and left ) it becomes rotten. 



// Return the minimum number of minutes required such that none of the cells has a Fresh Orange. If it's not possible, return -1.


// Examples:
// Input: grid = [ [2, 1, 1] , [0, 1, 1] , [1, 0, 1] ]

// Output: -1

// Explanation: Orange at (3,0) cannot be rotten.


https://static.takeuforward.org/content/ProblemSetter-NWsocTcc


// Input: grid = [ [2,1,1] , [1,1,0] , [0,1,1] ] 

// Output: 4

// Explanation:

https://static.takeuforward.org/content/ProblemSetter-yuB56suz

// Input: grid = [[0,1,2],[0,1,2],[2,1,1]]

// Output:
// 0
// 2
// 1
// 3

// Submit
// Constraints:
//   1 <= n, m <= 500
//   grid[i][j] == 0 or 1 or 2

// Similar Problems

// Hint 1
// "Since the rot spreads level by level, BFS (Queue-based) is the best approach. Push all initially rotten oranges (2) into the queue as starting points. Process oranges minute by minute, marking newly rotten oranges and tracking time."

// Hint 2
// "Count the total fresh oranges (1s) initially. Track the number of fresh oranges that rot over time. If, after BFS, some fresh oranges remain, return -1 (not all oranges can rot)."

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Rotten%20Oranges/init-kDyqve7H

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Rotten%20Oranges/1.png-RzavnjKl
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Rotten%20Oranges/2.png-ofzBwo5y
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Rotten%20Oranges/3.png-F1I6ZyjS
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Rotten%20Oranges/4.png-IWy4WkBk
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Rotten%20Oranges/5.png-Ju6GF1YF



class Solution {
    constructor() {
        // DelRow and delCol for neighbors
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

    /* Function to find number of minutes 
    so that all oranges get rotten */
    orangesRotting(grid) {
        // Get the dimensions of grid
        const n = grid.length;
        const m = grid[0].length;

        /* Variable to store time taken
        to get all oranges rotten */
        let time = 0;

        /* Variable to store 
        total count of oranges */
        let total = 0;

        /* Variable to store count of 
         oranges that are rotten */
        let count = 0;

        // Queue to perform BFS
        const q = [];

        // Traverse the grid
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                /* If cell contains orange, 
                increment total */
                if (grid[i][j] !== 0) total++;

                /* If cell contains rotten 
                 orange, push in queue */
                if (grid[i][j] === 2) {
                    q.push([i, j]);
                }
            }
        }

        // Perform BFS

        // Until the queue is empty
        while (q.length > 0) {
            // Get the size of queue
            const k = q.length;

            // Update count of rotten oranges
            count += k;

            // Perform BFS for current level
            for (let i = 0; i < k; i++) {
                // Get the cell from queue
                const cell = q.shift();

                // Get its coordinates
                const row = cell[0];
                const col = cell[1];

                // Traverse its 4 neighbors
                for (let i = 0; i < 4; i++) {
                    // Coordinates of new cell
                    const nRow = row + this.delRow[i];
                    const nCol = col + this.delCol[i];

                    /* check for valid, unvisited 
                     cells having fresh oranges */
                    if (this.isValid(nRow, nCol, n, m) && 
                        grid[nRow][nCol] === 1) {

                        /* Mark the new orange as rotten
                        and add it to the queue */
                        grid[nRow][nCol] = 2;
                        q.push([nRow, nCol]);
                    }
                }
            }

            /* If new oranges are rotten, then
             the time must be incremented */
            if (q.length > 0) time++;
        }

        /* If all the oranges are rotten,
        return the time taken */
        if (total === count) return time;

        // Otherwise return -1
        return -1;
    }
}

// Main function to test the solution
const grid = [
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 1]
];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to find number of minutes 
so that all oranges get rotten */
const ans = sol.orangesRotting(grid);

console.log("The minimum number of minutes required for all oranges to rotten are:", ans);






// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of grid)
// In the worst case, each fresh orange in the grid will be rotten and for each rotten orange, its 4 neighbors are checked taking O(4*N*M) time.

// Space Complexity: O(N*M)
// Using a queue data structure, which will store all cells if a grid is full of rotten oranges taking O(N*M) space.