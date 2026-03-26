// Unique paths II
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an m x n 2d array named matrix, where each cell is either 0 or 1. Return the number of unique ways to go from the top-left cell (matrix[0][0]) to the bottom-right cell (matrix[m-1][n-1]). A cell is blocked if its value is 1, and no path is possible through that cell.



// Movement is allowed in only two directions from a cell - right and bottom.


// Examples:
// Input: matrix = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]

// Output: 2

// Explanation: The two possible paths are:

// 1) down -> down-> right -> right

// 2) right -> right -> down -> down

// Input: matrix = [[0, 0, 0], [0, 0, 1], [0, 1, 0]]

// Output: 0

// Explanation: There is no way to reach the bottom-right cell.

// Input: matrix = [[0, 0, 0, 0], [0, 0, 1, 0]]

// Output:
// 0
// 2
// 1
// 4

// Submit
// Constraints:
// m == number of rows in matrix
// n == number of columns in matrix
// 1 <= n, m <= 100
// Value of each cell in matrix is either 0 or 1
// The answer will not exceed 109

// Hint 1
// "Let dp[i][j] represent the number of ways to reach cell (i, j). If matrix[i][j] == 1, the cell is blocked, so dp[i][j] = 0."

// Hint 2
// "A recursive approach without memoization results in exponential time complexity (O(2^{m+n})), making it inefficient for large grids. Using dynamic programming (O(m*n)), we store computed results in dp[][] to avoid redundant calculations."






//Recursion 
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Unique%20paths%20II/Image_1-YJj3yaom



/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    //Base case
    up = f(i-1, j)
    left = f(i, j-1)
}

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    if(i >= 0 && j>= 0 && mat[i][j] == 1)   return 0
    if(i == 0 && j == 0)   return 1
    if(i < 0 || j < 0)   return 0
}



class Solution {
    // Function to solve the problem using recursion
    func(i, j, matrix) {
        // Base case
        if (i >= 0 && j >= 0 && matrix[i][j] === 1) return 0;
        if (i === 0 && j === 0) return 1; 
        if (i < 0 || j < 0) return 0;

        /* Calculate the number of ways by
        moving up and left recursively.*/
        let up = this.func(i - 1, j, matrix);
        let left = this.func(i, j - 1, matrix);

        // Return the total ways
        return up + left;
    }

    /* Function to find all unique paths to reach 
    matrix[m-1][n-1] from matrix[0][0] with obstacles*/
    uniquePathsWithObstacles(matrix) {
        let m = matrix.length;
        let n = matrix[0].length;

        // Return the total number of paths
        return this.func(m - 1, n - 1, matrix);
    }
}

let maze = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];

// Create an instance of Solution class
let sol = new Solution();

console.log("Number of paths with obstacles:", sol.uniquePathsWithObstacles(maze));

// Complexity Analysis: 
// Time Complexity: O(2(M+N)*(M+N)), where M is the number of row and N is the number of column in 2D array. As, each cell has 2 choices and path length is near about (M+N) and each path would take (M+N) to travel as well.

// Space Complexity:O((M-1)+(N-1)), In the worst case, the depth of the recursion can reach (M-1)+(N-1), corresponding to the maximum number of steps required to reduce both i and j to 0.


//Memoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Unique%20paths%20II/-UbqXl0fI

class Solution {
    func(i, j, matrix, dp) {
        // Base cases
        if (i < 0 || j < 0 || matrix[i][j] === 1) return 0;
        else if (i === 0 && j === 0) return 1;

        // If the result is already computed, return it
        if (dp[i][j] !== -1) return dp[i][j];

        /* Calculate the number of ways by
        moving up and left recursively. */
        let up = this.func(i - 1, j, matrix, dp);
        let left = this.func(i, j - 1, matrix, dp);

        // Return the total ways
        return (dp[i][j] = up + left);
    }

    /* Function to find all unique paths to reach
    matrix[m-1][n-1] from matrix[0][0] with obstacles */
    uniquePathsWithObstacles(matrix) {
        let m = matrix.length;
        let n = matrix[0].length;

        // Initialize DP table to memoize results
        let dp = Array.from({ length: m }, () => Array(n).fill(-1));

        // Return the total number of paths
        return this.func(m - 1, n - 1, matrix, dp);
    }
}

// Main execution
const maze = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];

// Create an instance of Solution class
const sol = new Solution();

console.log("Number of paths with obstacles:", sol.uniquePathsWithObstacles(maze));

// Complexity Analysis: 
// Time Complexity: O(M*N), where M is the number of row and N is the number of column in 2D array. At max, there will be M*N calls of recursion as the subproblems can go upto M*N.

// Space Complexity:O((N-1)+(M-1)) + O(M*N), We are using a recursion stack space: O((N-1)+(M-1)), here (N-1)+(M-1) is the path length and an external DP Array of size ‘M*N’.


//Tabulation



class Solution {
    // Function to solve the problem using tabulation
    func(m, n, matrix, dp) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                
                // Base conditions
                if (matrix[i][j] === 1) {
                    /* If there's an obstacle at the 
                    cell, no paths can pass through it*/
                    dp[i][j] = 0;
                    continue;
                }
                if (i === 0 && j === 0) {
                    /* If we are at the starting 
                    point, there is one path to it*/
                    dp[i][j] = 1;
                    continue;
                }

                let up = 0;
                let left = 0;

                /* Check if we can move up and left 
                (if not at the edge of the maze)*/
                if (i > 0)
                    up = dp[i - 1][j];
                if (j > 0)
                    left = dp[i][j - 1];

                /* Total number of paths to reach (i, j)
                is the sum of paths from above and left*/
                dp[i][j] = up + left;
            }
        }

        /* The final result is stored in dp[n-1][m-1],
        which represents the destination*/
        return dp[n - 1][m - 1];
    }

    /* Function to find all unique paths to reach 
    matrix[m-1][n-1] from matrix[0][0] with obstacles*/
    uniquePathsWithObstacles(matrix) {
        const m = matrix[0].length; 
        const n = matrix.length;    

        // Initialize DP table to memoize results
        const dp = new Array(n).fill(0).map(() => new Array(m).fill(0));

        // Return the total number of paths
        return this.func(m, n, matrix, dp);
    }
}

const maze = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];

// Create an instance of Solution class
const sol = new Solution();

console.log("Number of paths with obstacles:", sol.uniquePathsWithObstacles(maze));

// Complexity Analysis: 
// Time Complexity: O(M*N), where M is the number of row and N is the number of column in 2D array. As the whole matrix is traversed once using two nested loops.

// Space Complexity:O(M*N), As an external DP Array of size ‘M*N’ is used to store the intermediate calculations.




//Speed Optimization
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Unique%20paths%20II/-Mt_3pYsY
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Unique%20paths%20II/-8f48VgWu



class Solution {
    // Function to solve the problem using tabulation
    func(m, n, matrix) {
        
        let prev = new Array(n).fill(0);
        let curr = new Array(n).fill(0);
        
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                
                // Base conditions
                if (matrix[i][j] === 1) {
                    /* If there's an obstacle at the 
                    cell, no paths can pass through it*/
                    curr[j] = 0;
                    continue;
                }
                if (i === 0 && j === 0) {
                    /* If we are at the starting 
                    point, there is one path to it*/
                    curr[j] = 1;
                    continue;
                }

                let up = 0;
                let left = 0;

                /* Check if we can move up and left 
                (if not at the edge of the maze)*/
                if (i > 0)
                    up = prev[j];
                if (j > 0)
                    left = curr[j - 1];

                /* Total number of paths to reach (i, j)
                is the sum of paths from above and left*/
                curr[j] = up + left;
            }
            
            prev = [...curr];
        }

        /* The final result is stored in dp[m-1][n-1],
        which represents the destination*/
        return prev[n - 1];
    }

    /* Function to find all unique paths to reach 
    matrix[m-1][n-1] from matrix[0][0] with obstacles*/
    uniquePathsWithObstacles(matrix) {
        let m = matrix.length;
        let n = matrix[0].length;

        // Return the total number of paths
        return this.func(m, n, matrix);
    }
}

// Driver code
const maze = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];

const sol = new Solution();
console.log("Number of paths with obstacles:", sol.uniquePathsWithObstacles(maze));


// Complexity Analysis: 
// Time Complexity: O(M*N), where M is the number of row and N is the number of column in 2D array. As the whole matrix is traversed once using two nested loops.

// Space Complexity:O(N), We are using an external array of size ‘N’ to store only one row.


