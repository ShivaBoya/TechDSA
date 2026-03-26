// Grid unique paths
// 100
// Medium
// Companies
// Hint
// IFQ
// Given two integers m and n, representing the number of rows and columns of a 2d array named matrix. Return the number of unique ways to go from the top-left cell (matrix[0][0]) to the bottom-right cell (matrix[m-1][n-1]).



//  Movement is allowed only in two directions from a cell: right and bottom.


// Examples:
// Input: m = 3, n = 2

// Output: 3

// Explanation: There are 3 unique ways to go from the top left to the bottom right cell.

// 1) right -> down -> down

// 2) down -> right -> down

// 3) down -> down -> right

// Input: m = 2, n = 4

// Output: 4

// Explanation: There are 4 unique ways to go from the top left to the bottom right cell.

// 1) down -> right -> right -> right

// 2) right -> down -> right -> right

// 3) right -> right -> down -> right

// 4) right -> right -> right -> down

// Input: m = 3, n = 3

// Output:
// 9
// 6
// 8
// 0

// Submit
// Constraints:
// 1 <= n, m <= 100
// The answer will not exceed 109

// Hint 1
// "The number of ways to reach a cell depends on how you got there: From the left (matrix[i][j-1]) From the top (matrix[i-1][j])"

// Hint 2
// "A recursive approach without memoization results in exponential time complexity (O(2^{m+n})), making it inefficient for large grids. Using dynamic programming (O(m*n)), we store results in a dp[][] table to avoid redundant calculations."





//Recusion

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Grid%20unique%20paths/grid1-9ZL75-eJ

class Solution {
    //Function to solve the problem using recursion
    func(i, j) {
        // Base case
        if (i === 0 && j === 0) return 1;

        // If we go out of bounds, there are no ways
        if (i < 0 || j < 0) return 0;

        /* Calculate the number of ways by
        moving up and left recursively*/
        let up = this.func(i - 1, j);
        let left = this.func(i, j - 1);

        // Return the total ways
        return up + left;
    }
    
    //Function to solve the problem using recursion
    uniquePaths(m, n) {
        // Return the total count (0-based indexing)
        return this.func(m - 1, n - 1);
    }
}

let m = 3;
let n = 2;

// Create an instance of Solution class
let sol = new Solution();

// Call the uniquePaths function and print the result
console.log("Number of ways: " + sol.uniquePaths(m, n));


// Time Complexity: O(2(M+N)*(M+N)), where M is the number of row and N is the number of column in 2D array. As, each cell has 2 choices and path length is near about (M+N) and each path would take (M+N) to travel as well.

// Space Complexity:O((M-1)+(N-1)), In the worst case, the depth of the recursion can reach (M-1)+(N-1), corresponding to the maximum number of steps required to reduce both i and j to 0.





//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Grid%20unique%20paths/-H-AWa2Vl

class Solution {
    //Function to solve the problem using recursion
    func(i, j, dp) {
        // Base case
        if (i === 0 && j === 0) return 1;

        // If we go out of bounds, there are no ways
        if (i < 0 || j < 0) return 0;
        
        /* If we have already computed the number 
        of ways for this cell, return it.*/
        if (dp[i][j] !== -1) return dp[i][j];

        /* Calculate the number of ways by
        moving up and left recursively*/
        let up = this.func(i - 1, j, dp);
        let left = this.func(i, j - 1, dp);

        // Store the result in dp table and return it.
        dp[i][j] = up + left;
        return dp[i][j];
    }
    
    //Function to solve the problem using recursion
    uniquePaths(m, n) {
        /* Initialize a memoization table (dp)
        to store the results of subproblems.*/
        const dp = Array.from(Array(m), () => Array(n).fill(-1));
        
        // Return the total count (0-based indexing)
        return this.func(m - 1, n - 1, dp);
    }
}

let m = 3;
let n = 2;

// Create an instance of Solution class
let sol = new Solution();

// Call the uniquePaths function and print the result
console.log("Number of ways: " + sol.uniquePaths(m, n));



// Complexity Analysis: 
// Time Complexity: O(M*N), where M is the number of row and N is the number of column in 2D array. At max, there will be M*N calls of recursion as the subproblems can go upto M*N.

// Space Complexity:O((N-1)+(M-1)) + O(M*N), We are using a recursion stack space: O((N-1)+(M-1)), here (N-1)+(M-1) is the path length and an external DP Array of size ‘M*N’.



//Tabulation
class Solution {
    // Function to solve the problem using tabulation
    func(m, n, dp) {
        // Loop through the grid using two nested loops
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                // Base condition
                if (i === 0 && j === 0) {
                    dp[i][j] = 1;
                    /* Skip the rest of the loop and 
                    continue with the next iteration.*/
                    continue; 
                }

                /* Initialize variables to store the number
                of ways from cell above (up) and left (left)*/
                let up = 0;
                let left = 0;

                /* If we are not at first row (i > 0), update '
                up' with the value from the cell above*/
                if (i > 0)
                    up = dp[i - 1][j];

                /* If we are not at the first column (j > 0),
                update 'left' with value from the cell to left*/
                if (j > 0)
                    left = dp[i][j - 1];

                /* Calculate the number of ways to reach
                the current cell by adding 'up' and 'left'*/
                dp[i][j] = up + left;
            }
        }

        // The result is stored in bottom-right cell (m-1, n-1)
        return dp[m - 1][n - 1];
    }

    /* Function to count the total ways
    to reach (0,0) from (m-1,n-1)*/
    uniquePaths(m, n) {
        /* Initialize a memoization table (dp)
        to store the results of subproblems*/
        let dp = new Array(m).fill().map(() => new Array(n).fill(0));

        // Return the total count (0-based indexing)
        return this.func(m, n, dp);
    }
}

let m = 3;
let n = 2;

// Create an instance of Solution class
let sol = new Solution();

// Call the uniquePaths function and print the result
console.log("Number of ways:", sol.uniquePaths(m, n));


// Complexity Analysis: 
// Time Complexity: O(M*N), where M is the number of row and N is the number of column in 2D array. As the whole matrix is traversed once using two nested loops.

// Space Complexity:O(M*N), As an external DP Array of size ‘M*N’ is used to store the intermediate calculations.







//Speed Optimazation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Grid%20unique%20paths/-omJL_Y8-
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Grid%20unique%20paths/-0GF_GH8z



class Solution {
    // Function to solve the problem using space optimization
    func(m, n) {
        /* Create an array to represent
        the previous row of the grid*/
        let prev = new Array(n).fill(0);

        // Iterate through the rows of the grid
        for (let i = 0; i < m; i++) {
            /* Create a temporary array 
            to represent the current row*/
            let temp = new Array(n).fill(0);

            for (let j = 0; j < n; j++) {
                // Base case
                if (i === 0 && j === 0) {
                    temp[j] = 1;
                    continue;
                }

                /* Initialize variables to store the number
                of ways from the cell above (up) and left (left)*/
                let up = (i > 0) ? prev[j] : 0;
                let left = (j > 0) ? temp[j - 1] : 0;

                /* Calculate the number of ways to reach
                the current cell by adding 'up' and 'left'*/
                temp[j] = up + left;
            }

            /* Update the previous array with 
            values calculated for the current row*/
            prev = temp.slice();
        }

        /* The result is stored in the 
        last cell of the previous row (n-1)*/
        return prev[n - 1];
    }

    /* Function to count the total ways
    to reach (0,0) from (m-1,n-1)*/
    uniquePaths(m, n) {
        // Return the total count (0-based indexing)
        return this.func(m, n);
    }
}

let m = 3;
let n = 2;

// Create an instance of Solution class
let sol = new Solution();

// Call the uniquePaths function and print the result
console.log("Number of ways:", sol.uniquePaths(m, n));


// Complexity Analysis: 
// Time Complexity: O(M*N), where M is the number of row and N is the number of column in 2D array. As the whole matrix is traversed once using two nested loops.

// Space Complexity:O(N), We are using an external array of size ‘N’ to store only one row.
