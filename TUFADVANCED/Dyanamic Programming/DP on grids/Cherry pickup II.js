// Cherry pickup II
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a n x m 2d integer array called matrix where matrix[i][j] represents the number of cherries you can pick up from the (i, j) cell.Given two robots that can collect cherries, one is located at the top-leftmost (0, 0) cell and the other at the top-rightmost (0, m-1) cell.



// Return the maximum number of cherries that can be picked by the two robots in total, following these rules:

// Robots that are standing on (i, j) cell can only move to cell (i + 1, j - 1), (i + 1, j), or (i + 1, j + 1), if it exists in the matrix.
// A robot will pick up all the cherries in a given cell when it passes through that cell.
// If both robots come to the same cell at the same time, only one robot takes the cherries.
// Both robots must reach the bottom row in matrix.

// Examples:
// Input: matrix = [[2, 1, 3], [4, 2, 5], [1, 6, 2], [7, 2, 8]]

// Output: 37

// Explanation: Possible left robot path:-

// Start at 0th cell (2) -> down (4) -> down-right (6) ->down-left (7)

// Possible right robot path:-

// Start at 2nd cell (3) -> down (5) -> down (2) -> down (8)

// Input: matrix = [[1, 4, 4, 1], [1, 2, 2, 1], [5, 6, 10, 11], [8, 1, 1, 1]]

// Output: 32

// Explanation: Possible left robot path:-

// Start at 0th cell (1) -> down-right (2) -> down (6) ->down-left (8)

// Possible right robot path:-

// Start at 3rd cell (1) -> down-left (2) -> down-right (11) -> down (1)

// Input: matrix = [[1, 2, 3], [5, 4, 6], [4, 4, 1]]

// Output:
// 20
// 24
// 19
// 23

// Submit
// Constraints:
// n == number of rows in matrix
// m == number of columns in matrix
// 2 <= n, m <= 70
// 0 <= matrix[i][j] <= 1000

// Hint 1
// A recursive approach with memoization is a natural way to solve this problem. Define a function that represents the maximum cherries collected when both robots are at specific positions in a given row. The function should consider all valid moves for both robots and return the optimal value.

// Hint 2
// To optimize further, an iterative bottom-up DP approach can be used. Instead of computing values recursively, maintain a DP table where each entry stores the best possible number of cherries collected when the robots are in specific positions. Start from the last row and work upward, simulating the robots' movement




//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Cherry%20pickup%20II/-JgRXKaOH
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Cherry%20pickup%20II/-tKaF4PTi
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Cherry%20pickup%20II/-tXs3ykXT

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j1, j2){
    //Base case
    for(di = -1; di <= 1; di++){
        for(dj = -1; dj <=1; dj++){
            ans = 0;
            if(j1 == j2){
                ans = mat[i][j1] + f(i + 1, j1 + di, j2 + dj)
            else
                ans = mat[i][j1] + mat[i][j2] + f(i + 1, j1 + di, j2 + dj)
            }
        }
    }
}


/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j1, j2){
    //Base case
    maxi = INT_MIN
    for(di = -1; di <= 1; di++){
        for(dj = -1; dj <=1; dj++){
            ans = 0;
            if(j1 == j2)
                ans = mat[i][j1] + f(i + 1, j1 + di, j2 + dj)
            else
                ans = mat[i][j1] + mat[i][j2] + f(i + 1, j1 + di, j2 + dj)
            maxi = max(maxi, ans)
        }
    }
    return maxi
}

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j1, j2){
    if(j1 < 0 || j1>= m || j2 < 0 || j2 >= m)   return -1e9
    if(i == n-1) {
        if(j1 == j2)
            return mat[i][j1]
        else
            return mat[i][j1] + mat[i][j2]
    }  
}



class Solution {
    /* Function to find the maximum cherries
    that can be collected recursively*/
    func(i, j1, j2, n, m, matrix) {
        // Base cases
        if (j1 < 0 || j1 >= m || j2 < 0 || j2 >= m)
            return -1e9;

        if (i === n - 1) {
            if (j1 === j2)
                return matrix[i][j1];
            else
                return matrix[i][j1] + matrix[i][j2];
        }

        let maxi = -Infinity;

        // Try all possible moves for both positions (j1, j2)
        for (let di = -1; di <= 1; di++) {
            for (let dj = -1; dj <= 1; dj++) {
                let ans;

                if (j1 === j2)
                    ans = matrix[i][j1] + this.func(i + 1, j1 + di, j2 + dj, n, m, matrix);
                else
                    ans = matrix[i][j1] + matrix[i][j2] + this.func(i + 1, j1 + di, j2 + dj, n, m, matrix);

                // Update the maximum result
                maxi = Math.max(maxi, ans);
            }
        }

        // Return the maximum cherries collected
        return maxi;
    }
    // Function to find maximum cherries that can be collected
    cherryPickup(matrix) {
        const n = matrix.length;
        const m = matrix[0].length;

        // Return the maximum cherries collected
        return this.func(0, 0, m - 1, n, m, matrix);
    }
}

// Test case
let matrix = [
    [2, 3, 1, 2],
    [3, 4, 2, 2],
    [5, 6, 3, 5]
];

// Create an instance of Solution class
let sol = new Solution();

// Call the function and print the result
console.log(sol.cherryPickup(matrix));




// Time Complexity: O(3(N)*3(N)), where N is the number of row. As, for each cell, each of the robots has 3 options and there are N rows to be considered.

// Space Complexity:O(N), at maximum the depth of the recursive stack can go upto N.


//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Cherry%20pickup%20II/-j7ZylSVa

class Solution {
    /* Function to find the maximum cherries
    that can be collected using memoization*/
    func(i, j1, j2, n, m, matrix, dp) {
        // Base cases
        if (j1 < 0 || j1 >= m || j2 < 0 || j2 >= m)
            return -1e9;

        if (i === n - 1) {
            if (j1 === j2)
                return matrix[i][j1];
            else
                return matrix[i][j1] + matrix[i][j2];
        }
        
        /* If the result for this state 
        is already computed, return it*/
        if (dp[i][j1][j2] != -1)
            return dp[i][j1][j2];
            
        let maxi = -Infinity;

        // Try all possible moves for both positions (j1, j2)
        for (let di = -1; di <= 1; di++) {
            for (let dj = -1; dj <= 1; dj++) {
                let ans;

                if (j1 === j2)
                    ans = matrix[i][j1] + this.func(i + 1, j1 + di, j2 + dj, n, m, matrix, dp);
                else
                    ans = matrix[i][j1] + matrix[i][j2] + this.func(i + 1, j1 + di, j2 + dj, n, m, matrix, dp);

                // Update the maximum result
                maxi = Math.max(maxi, ans);
            }
        }

        // Store the maximum result for this state in dp
        dp[i][j1][j2] = maxi;
        return dp[i][j1][j2];
    }
    // Function to find maximum cherries that can be collected
    cherryPickup(matrix) {
        const n = matrix.length;
        const m = matrix[0].length;
        
        // Initialize a 3D dp array with -1 values
        const dp = new Array(n).fill(null).map(() =>
            new Array(m).fill(null).map(() =>
                new Array(m).fill(-1)
            )
        );

        // Return the maximum cherries collected
        return this.func(0, 0, m - 1, n, m, matrix, dp);
    }
}

// Test case
let matrix = [
    [2, 3, 1, 2],
    [3, 4, 2, 2],
    [5, 6, 3, 5]
];

// Create an instance of Solution class
let sol = new Solution();

// Call the function and print the result
console.log(sol.cherryPickup(matrix));

// Complexity Analysis: 
// Time Complexity: O(N*M*M) * 9. At max, there will be N*M*M calls of recursion to solve a new problem and in every call, two nested loops together run for 9 times.

// Space Complexity:O(N) + O(N*M*M). We are using a recursion stack space of O(N), where N is the path length and an external DP Array of size ‘N*M*M’.



//Tabulation



class Solution {
    /* Function to find the maximum cherries 
    that can be collected using tabulation*/
    func(n, m, matrix) {
        // Initialize a 3D DP array to store computed results
        let dp = new Array(n);
        for (let i = 0; i < n; i++) {
            dp[i] = new Array(m);
            for (let j = 0; j < m; j++) {
                dp[i][j] = new Array(m).fill(0);
            }
        }

        // Initialize the DP array for the last row
        for (let j1 = 0; j1 < m; j1++) {
            for (let j2 = 0; j2 < m; j2++) {
                if (j1 === j2)
                    dp[n - 1][j1][j2] = matrix[n - 1][j1];
                else
                    dp[n - 1][j1][j2] = matrix[n - 1][j1] + matrix[n - 1][j2];
            }
        }

        /* Outer nested loops for traversing the DP array
        from the second-to-last row up to the first row*/
        for (let i = n - 2; i >= 0; i--) {
            for (let j1 = 0; j1 < m; j1++) {
                for (let j2 = 0; j2 < m; j2++) {
                    let maxi = Number.MIN_SAFE_INTEGER;

                    // Iterate through all possible move combinations
                    for (let di = -1; di <= 1; di++) {
                        for (let dj = -1; dj <= 1; dj++) {
                            let ans;

                            if (j1 === j2) {
                                ans = matrix[i][j1];
                            } else {
                                ans = matrix[i][j1] + matrix[i][j2];
                            }

                            // Check if the move is valid
                            if (
                                j1 + di >= 0 && j1 + di < m &&
                                j2 + dj >= 0 && j2 + dj < m
                            ) {
                                ans += dp[i + 1][j1 + di][j2 + dj];
                            } else {
                                // Very large negative value for invalid moves
                                ans += -1e9; 
                            }

                            maxi = Math.max(ans, maxi);
                        }
                    }

                    dp[i][j1][j2] = maxi;
                }
            }
        }

        // The maximum cherries will be stored in dp[0][0][m - 1]
        return dp[0][0][m - 1];
    }
    //Function to find the maximum cherries collected
    cherryPickup(matrix) {
        let n = matrix.length;
        let m = matrix[0].length;

        return this.func(n, m, matrix);
    }
}

const matrix = [
    [2, 3, 1, 2],
    [3, 4, 2, 2],
    [5, 6, 3, 5]
];

// Create an instance of Solution class
const sol = new Solution();

// Call cherryPickup function and print the result
console.log("The maximum cherries that can be collected is", sol.cherryPickup(matrix));


// Complexity Analysis: 
// Time Complexity: O((N*M*M)*9), The outer nested loops run for (N*M*M) times and the inner two nested loops run for 9 times

// Space Complexity:O(N*M*M), As an external array of size ‘N*M*M’ is used.


//Speed Optimaization



class Solution {
    /* Function to find the maximum cherries 
    that can be collected using space optimization*/
    func(n, m, matrix) {
        /* Declare two 2D arrays 'front' and
        'cur' to store computed results*/
        let front = new Array(m);
        let cur = new Array(m);
        for (let i = 0; i < m; i++) {
            front[i] = new Array(m).fill(0);
            cur[i] = new Array(m).fill(0);
        }

        // Initialize 'front' for the last row
        for (let j1 = 0; j1 < m; j1++) {
            for (let j2 = 0; j2 < m; j2++) {
                if (j1 === j2)
                    front[j1][j2] = matrix[n - 1][j1];
                else
                    front[j1][j2] = matrix[n - 1][j1] + matrix[n - 1][j2];
            }
        }

        /* Outer nested loops for traversing the DP array
        from the second-to-last row up to the first row*/
        for (let i = n - 2; i >= 0; i--) {
            for (let j1 = 0; j1 < m; j1++) {
                for (let j2 = 0; j2 < m; j2++) {
                    let maxi = Number.MIN_SAFE_INTEGER;

                    // Inner nested loops to try out 9 options
                    for (let di = -1; di <= 1; di++) {
                        for (let dj = -1; dj <= 1; dj++) {
                            let ans;

                            if (j1 === j2)
                                ans = matrix[i][j1];
                            else
                                ans = matrix[i][j1] + matrix[i][j2];

                            // Check if the move is valid
                            if (
                                j1 + di >= 0 && j1 + di < m &&
                                j2 + dj >= 0 && j2 + dj < m
                            ) {
                                ans += front[j1 + di][j2 + dj];
                            } else {
                                /* A very large negative
                                value for invalid moves*/
                                ans += -1e9; 
                            }

                            // Update the maximum result
                            maxi = Math.max(ans, maxi);
                        }
                    }

                    /* Store the maximum result for
                    this state in the 'cur' array*/
                    cur[j1][j2] = maxi;
                }
            }

            /* Update 'front' with the values 
            from 'cur' for the next iteration*/
            for (let j = 0; j < m; j++) {
                front[j] = cur[j].slice();
            }
        }

        /* The maximum cherries that can be collected is
        stored at the top-left corner of the 'front'*/
        return front[0][m - 1];
    }

    // Function to find the maximum cherries collected
    cherryPickup(matrix) {
        let n = matrix.length;
        let m = matrix[0].length;

        // Return the answer
        return this.func(n, m, matrix);
    }
}

const matrix = [[2, 3, 1, 2],
                [3, 4, 2, 2],
                [5, 6, 3, 5]];

    // Create an instance of Solution class
    const sol = new Solution();

    // Call the cherryPickup function and print the result
    console.log(sol.cherryPickup(matrix));
   


//     Complexity Analysis: 
// Time Complexity: O((N*M*M)*9), The outer nested loops run for (N*M*M) times and the inner two nested loops run for 9 times

// Space Complexity:O(M*M). As an external array of size ‘M*M’ is used.
