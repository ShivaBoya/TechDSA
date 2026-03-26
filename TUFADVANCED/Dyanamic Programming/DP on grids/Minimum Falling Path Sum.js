// Minimum Falling Path Sum
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a 2d array called matrix consisting of integer values. Return the minimum path sum that can be obtained by starting at any cell in the first row and ending at any cell in the last row.



// Movement is allowed only to the bottom, bottom-right, or bottom-left cell of the current cell.


// Examples:
// Input: matrix = [[1, 2, 10, 4], [100, 3, 2, 1], [1, 1, 20, 2], [1, 2, 2, 1]]

// Output: 6

// Explanation: One optimal route can be:-

// Start at 1st cell of 1st row -> bottom-right -> bottom -> bottom-left.

// Input: matrix = [[1, 4, 3, 1], [2, 3, -1, -1], [1, 1, -1, 8]]

// Output: -1

// Explanation: One optimal route can be:-

// Start at 4th cell of 1st row -> bottom-left -> bottom.

// Input: matrix = [[4, 3, 4], [4, 5, 1], [4, 6, 2], [4, 1, 4]]

// Output:
// 8
// 10
// 19
// 7

// Submit
// Constraints:
// m == number of rows in matrix
// n == number of columns in matrix
// 1 <= n, m <= 100
// -1000 <= matrix[i][j] <= 1000
// The answer will not exceed 109

// Hint 1
// Let dp[i][j] be the minimum path sum to reach cell (i, j). The answer is the minimum value in the last row:min(dp[m−1][0],dp[m−1][1],...,dp[m−1][n−1])

// Hint 2
// "A recursive approach results in exponential time complexity (O(3^m)) due to overlapping subproblems. Using dynamic programming (O(m * n)), store results in a dp[][] table to avoid redundant calculations."


//Recursin
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Minimum%20path%20sum%20in%20grid/-sRz3Sz6J
/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    //Base case
     down =  mat[i][j] + f(i+1, j)
    diagonalRight = mat[i][j] + f(i+1, j+1)
    diagonalLeft = mat[i][j] + f(i+1, j-1)
}

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    //Base case
    down =  mat[i][j] + f(i+1, j)
    diagonalRight = mat[i][j] + f(i+1, j+1)
    diagonalLeft = mat[i][j] + f(i+1, j-1)
    return min(down, diagonalLeft, diagonalRight)
}
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Minimum%20path%20sum%20in%20grid/min-Pe3lVg08
/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    if(j < 0 || j > M)   return   INT_MAX
    if(i == 0)   return mat[0][j]
    //code
}

class Solution {
    /* Function to recursively find the
    minimum path sum for a given cell*/
    func(i, j, m, matrix) {
        // Base Conditions
        if (j < 0 || j >= m)
            return 1e9;
        if (i === 0)
            return matrix[0][j];
    
        /* Calculate the minimum path sum by 
        considering three possible directions:
        up, left diagonal, and right diagonal*/
        const up = matrix[i][j] + this.func(i - 1, j, m, matrix);
        const leftDiagonal = matrix[i][j] + this.func(i - 1, j - 1, m, matrix);
        const rightDiagonal = matrix[i][j] + this.func(i - 1, j + 1, m, matrix);
    
        // Return the minimum of the three paths
        let temp = Math.min(leftDiagonal, rightDiagonal);
        return Math.min(up, temp);
    }
    
    // Function to find the minimum path sum in given matrix
    minFallingPathSum(matrix) {
        const n = matrix.length;
        const m = matrix[0].length;
    
        let mini = Infinity;
    
        /* Iterate through each cell in the first row to
        find minimum path sum starting from each of them*/
        for (let j = 0; j < m; j++) {
            const ans = this.func(n - 1, j, m, matrix);
            mini = Math.min(mini, ans);
        }
        
        // Return the minimum path sum
        return mini;
    }
}

const matrix = [
    [1, 2, 10, 4],
    [100, 3, 2, 1],
    [1, 1, 20, 2],
    [1, 2, 2, 1]
];

// Create an instance of Solution class
const sol = new Solution();

// Call the minFallingPathSum function and print the result
console.log(sol.minFallingPathSum(matrix));

// Complexity Analysis: 
// Time Complexity: O(3N*M), where N and M are the number of rows and columns. For each cell (total cells are M) in the starting row, 3 choices are made, and at max, the number of subproblems can be N.

// Space Complexity:O(N), The depth of the recursion is proportional to the height of the triangle N. Therefore, the space used by the call stack is O(N).




//Memoization
class Solution {
    /* Function to recursively find the
    minimum path sum for a given cell*/
    func(i, j, m, matrix, dp) {
        // Base Conditions
        if (j < 0 || j >= m)
            return 1e9;
        if (i === 0)
            return matrix[0][j];
        
        /* If the result for this cell is
        already calculated, return it*/
        if (dp[i][j] !== -1)
            return dp[i][j];
    
        /* Calculate the minimum path sum by 
        considering three possible directions:
        up, left diagonal, and right diagonal*/
        const up = matrix[i][j] + this.func(i - 1, j, m, matrix, dp);
        const leftDiagonal = matrix[i][j] + this.func(i - 1, j - 1, m, matrix, dp);
        const rightDiagonal = matrix[i][j] + this.func(i - 1, j + 1, m, matrix, dp);
    
        // Store the minimum of the three paths in dp
        dp[i][j] = Math.min(up, Math.min(leftDiagonal, rightDiagonal));
        return dp[i][j];
    }
    
    // Function to find the minimum path sum in given matrix
    minFallingPathSum(matrix) {
        const n = matrix.length;
        const m = matrix[0].length;
    
        // Memoization table to store computed results
        const dp = Array.from(Array(n), () => Array(m).fill(-1));
    
        let mini = Infinity;
    
        /* Iterate through each cell in the first row to
        find minimum path sum starting from each of them*/
        for (let j = 0; j < m; j++) {
            const ans = this.func(n - 1, j, m, matrix, dp);
            mini = Math.min(mini, ans);
        }
        
        // Return the minimum path sum
        return mini;
    }
}

const matrix = [
    [1, 2, 10, 4],
    [100, 3, 2, 1],
    [1, 1, 20, 2],
    [1, 2, 2, 1]
];

// Create an instance of Solution class
const sol = new Solution();

// Call the minFallingPathSum function and print the result
console.log(sol.minFallingPathSum(matrix));


// Complexity Analysis: 
// Time Complexity: O(N*M), where N is the number of rows and M is the number of columns in the given 2D array. At max, there will be NxM calls of recursion as the subproblems can go upto N*M.

// Space Complexity: O(N*M), An external DP Array of size NxM is used, and the recursion stack space takes O(N).


//Tabulation
class Solution {
    /* Function to find the minimum
    path sum in the given matrix */
    minFallingPathSum(matrix) {
        const n = matrix.length;
        const m = matrix[0].length;

        /* Create a 2D DP array to
        store minimum path sums*/
        const dp = Array.from({ length: n }, () => Array(m).fill(0));

        /* Initialize the first row of dp
        with values from the matrix*/
        for (let j = 0; j < m; j++) {
            dp[0][j] = matrix[0][j];
        }

        /* Iterate through the matrix rows
        starting from the second row*/
        for (let i = 1; i < n; i++) {
            for (let j = 0; j < m; j++) {
                /* Calculate the minimum path sum for the
                current cell considering three possible 
                directions: up, left diagonal, and right diagonal*/

                // Up direction
                const up = matrix[i][j] + dp[i - 1][j];

                // Left diagonal direction (if it's a valid move)
                let leftDiagonal = matrix[i][j];
                if (j - 1 >= 0) {
                    leftDiagonal += dp[i - 1][j - 1];
                } else {
                    leftDiagonal += Infinity;
                }

                // Right diagonal direction
                let rightDiagonal = matrix[i][j];
                if (j + 1 < m) {
                    rightDiagonal += dp[i - 1][j + 1];
                } else {
                    rightDiagonal += Infinity;
                }

                // Store the minimum of the three paths in dp
                dp[i][j] = Math.min(up, Math.min(leftDiagonal, rightDiagonal));
            }
        }

        /* Find the minimum value in the last row of dp, which
        represents the minimum path sums ending at each cell*/
        let mini = Infinity;
        for (let j = 0; j < m; j++) {
            mini = Math.min(mini, dp[n - 1][j]);
        }

        // Minimum path sum is the minimum value in last row
        return mini;
    }
}

const matrix = [
    [1, 2, 10, 4],
    [100, 3, 2, 1],
    [1, 1, 20, 2],
    [1, 2, 2, 1]
];

// Create an instance of Solution class
const sol = new Solution();

// Call the minFallingPathSum function and print the result
console.log(sol.minFallingPathSum(matrix));


// Complexity Analysis: 
// Time Complexity: O(N*M), where N is the number of rows and M is the number of columns in the given 2D array. As the whole matrix is traversed once using two nested loops.

// Space Complexity:O(N*M), As an external DP Array of size NxM is used to store the intermediate calculations.



//Speed Optimaization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Minimum%20path%20sum%20in%20grid/-FJI-a9xi


class Solution {
    /* Function to find the minimum
    path sum in the given matrix */
    minFallingPathSum(matrix) {
        let n = matrix.length;
        let m = matrix[0].length;

        // Represents previous row's minimum path sums
        let prev = new Array(m).fill(0);

        // Represents current row's minimum path sums
        let cur = new Array(m).fill(0);

        // Initialize the first row (base condition)
        for (let j = 0; j < m; j++) {
            prev[j] = matrix[0][j];
        }

        for (let i = 1; i < n; i++) {
            for (let j = 0; j < m; j++) {
                /* Calculate the minimum path sum for the 
                current cell considering three possible 
                directions: up, left diagonal, and right diagonal*/

                // Up direction
                let up = matrix[i][j] + prev[j];

                // Left diagonal direction
                let leftDiagonal = matrix[i][j];
                if (j - 1 >= 0) {
                    leftDiagonal += prev[j - 1];
                } else {
                    leftDiagonal += Number.POSITIVE_INFINITY;
                }

                // Right diagonal direction
                let rightDiagonal = matrix[i][j];
                if (j + 1 < m) {
                    rightDiagonal += prev[j + 1];
                } else {
                    rightDiagonal += Number.POSITIVE_INFINITY;
                }

                /* Store the minimum of the 
                three paths in the current row*/
                cur[j] = Math.min(up, Math.min(leftDiagonal, rightDiagonal));
            }

            /* Update the 'prev' array with the values from 
            the 'cur' array for the next iteration*/
            prev = cur.slice();
        }

        /* Find the minimum value in the last row of 'prev',
        which represents minimum path sums ending at each cell*/
        let mini = Number.POSITIVE_INFINITY;
        for (let j = 0; j < m; j++) {
            mini = Math.min(mini, prev[j]);
        }

        /* The minimum path sum is the minimum
        value in the last row of 'prev'*/
        return mini;
    }
}

const matrix = [
    [1, 2, 10, 4],
    [100, 3, 2, 1],
    [1, 1, 20, 2],
    [1, 2, 2, 1]
];

// Create an instance of Solution class
const sol = new Solution();

// Call the minFallingPathSum function and print the result
console.log(sol.minFallingPathSum(matrix));


// Complexity Analysis: 
// Time Complexity: O(N*M), where N is the number of rows and M is the number of columns in the given 2D array. As the whole matrix is traversed once using two nested loops.

// Space Complexity: O(M), as two external arrays of size M are used.