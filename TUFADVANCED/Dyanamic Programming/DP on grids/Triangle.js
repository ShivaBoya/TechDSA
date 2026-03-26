// Triangle
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a 2d integer array named triangle with n rows. Its first row has 1 element and each succeeding row has one more element in it than the row above it. Return the minimum falling path sum from the first row to the last.



// Movement is allowed only to the bottom or bottom-right cell from the current cell.


// Examples:
// Input: triangle = [[1], [1, 2], [1, 2, 4]]

// Output: 3

// Explanation: One possible route can be:

// Start at 1st row -> bottom -> bottom.

// Input: triangle = [[1], [4, 7], [4,10, 50], [-50, 5, 6, -100]]

// Output: -42

// Explanation: One possible route can be:

// Start at 1st row -> bottom-right -> bottom-right -> bottom-right

// Input: triangle = [[3], [-1, 3], [-3, 2, 4], [8, 8, 1, -4]]

// Output:
// 16
// 5
// 0
// -2

// Submit
// Constraints:
// n == number of rows in triangle
// 1 <= n <= 200
// -104 <= triangle[i][j] <= 104
// triangle[0].length == 1
// triangle[i].length = triangle[i-1].length + 1
// The answer will not exceed 109

// Hint 1
// "Each cell’s minimum falling path sum depends on the minimum of its reachable previous row elements. dp[i][j]=triangle[i][j]+min(dp[i−1][j],dp[i−1][j−1]) This ensures we accumulate the smallest possible sum while moving downward."




//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Triangle/tria1-gOQplqRy

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    //Base case
    down =  mat[i][j] + f(i+1, j)
    diagonal = mat[i][j] + f(i+1, j+1)
}


/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    //Base case
    down =  mat[i][j] + f(i+1, j)
    diagonal = mat[i][j] + f(i+1, j+1)
    return min(down, diagonal)
}
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Triangle/tria-gjwUKyg7
/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(i,j){
    if(i == N-1)   return mat[i][j]
    //code
}



class Solution {
    // Function to find the minimum path sum recursively
    func(i, j, triangle, n) {
        // If we're at bottom row, return value of current cell
        if (i === n - 1)
            return triangle[i][j];

        // Calculate the sum of two possible paths
        let down = triangle[i][j] + this.func(i + 1, j, triangle, n);
        let diagonal = triangle[i][j] + this.func(i + 1, j + 1, triangle, n);

        // Return the minimum of the two paths
        return Math.min(down, diagonal);
    }

    // Function to find out the minimum path sum
    minTriangleSum(triangle) {
        // Get the number of rows in the triangle
        let n = triangle.length;

        // Return the minimum path sum
        return this.func(0, 0, triangle, n);
    }
}

const triangle = [
    [1],
    [2, 3],
    [3, 6, 7],
    [8, 9, 6, 10]
];

// Create an instance of Solution class
const sol = new Solution();

// Call the minTriangleSum function and print result
console.log("Minimum path sum in triangle:", sol.minTriangleSum(triangle));


// Complexity Analysis: 
// Time Complexity: O(2N), where N is the number of rows . As, each cell has 2 choices and at max the number of subproblems can be N.

// Space Complexity:O(N), The depth of the recursion is proportional to the height of the triangle N. Therefore, the space used by the call stack is O(N).


//Momoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Triangle/-TSplBi2h

class Solution {
    // Function to find the minimum path sum using memoization
    func(i, j, triangle, n, dp) {
        /* If the result for this cell is
        already calculated, return it*/
        if (dp[i][j] !== -1) {
            return dp[i][j];
        }

        // If we're at bottom row, return value of current cell
        if (i === n - 1) {
            return triangle[i][j];
        }

        // Calculate the sum of two possible paths
        let down = triangle[i][j] + this.func(i + 1, j, triangle, n, dp);
        let diagonal = triangle[i][j] + this.func(i + 1, j + 1, triangle, n, dp);

        // Store the minimum sum in dp and return it
        dp[i][j] = Math.min(down, diagonal);
        return dp[i][j];
    }

    // Function to find out the minimum path sum
    minTriangleSum(triangle) {
        // Get the number of rows in the triangle
        let n = triangle.length;

        /* Initialize a memoization table
        to store computed results*/
        let dp = Array.from({ length: n }, () => Array(n).fill(-1));

        // Return the minimum path sum
        return this.func(0, 0, triangle, n, dp);
    }
}

let triangle = [
    [1],
    [2, 3],
    [3, 6, 7],
    [8, 9, 6, 10]
];

// Create an instance of Solution class
let sol = new Solution();

// Call the minTriangleSum function and print result
console.log("Minimum path sum in triangle:", sol.minTriangleSum(triangle));


// Complexity Analysis: 
// Time Complexity: O(N), where N is the number of rows. As the total number of different subproblems can go upto N.

// Space Complexity:O(N) + O(N*N), We are using a recursion stack space of N and an extra DP array of size N*N.



//Tabulation
class Solution {
    // Function to find the minimum path sum using tabulation
    func(triangle, n, dp) {
        /* Initialize the bottom row of dp
        with the values from the triangle*/
        for (let j = 0; j < n; j++) {
            dp[n - 1][j] = triangle[n - 1][j];
        }

        // Iterate through the triangle rows in reverse order
        for (let i = n - 2; i >= 0; i--) {
            for (let j = i; j >= 0; j--) {
                // Calculate the minimum path sum for current cell
                let down = triangle[i][j] + dp[i + 1][j];
                let diagonal = triangle[i][j] + dp[i + 1][j + 1];

                // Store the minimum of the two possible paths in dp
                dp[i][j] = Math.min(down, diagonal);
            }
        }
        // Top-left cell of dp now contains the minimum path sum
        return dp[0][0];
    }

    // Function to find out the minimum path sum
    minTriangleSum(triangle) {
        // Get the number of rows in the triangle
        let n = triangle.length;
        
        /* Initialize a memoization table
        to store computed results*/
        let dp = new Array(n).fill().map(() => new Array(n).fill(0));
    
        // Return the minimum path sum
        return this.func(triangle, n, dp);
    }
}

let triangle = [
    [1],
    [2, 3],
    [3, 6, 7],
    [8, 9, 6, 10]
];

// Create an instance of Solution class
let sol = new Solution();

// Call the minTriangleSum function and print result
console.log(sol.minTriangleSum(triangle));

// Complexity Analysis: 
// Time Complexity: O(N*N), where N is the number of rows. As the whole triangle is traversed once using two nested loops.

// Space Complexity:O(N*N), As an external DP Array of size ‘N*N’ is used to store the intermediate calculations.





//Speed Optimoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20grids/Triangle/-n9Hio_JX




class Solution {
    // Function to find minimum path sum using space optimization
    func(triangle, n) {
        // Represents the previous row
        let front = new Array(n).fill(0);
        
        // Represents the current row
        let cur = new Array(n).fill(0);
        
        /* Initialize the front array with values
        from the last row of the triangle*/
        for (let j = 0; j < n; j++) {
            front[j] = triangle[n - 1][j];
        }
        
        // Iterate through triangle rows in reverse order
        for (let i = n - 2; i >= 0; i--) {
            for (let j = 0; j <= i; j++) {
                // Calculate minimum path sum for current cell
                let down = triangle[i][j] + front[j];
                let diagonal = triangle[i][j] + front[j + 1];
                
                /* Store the minimum of the two 
                possible paths in the current row*/
                cur[j] = Math.min(down, diagonal);
            }
            // Update front array with the values from current row
            front.splice(0, i + 1, ...cur.slice(0, i + 1));
        }
        
        /* The front array now contains the minimum path 
        sum from the top to the bottom of the triangle*/
        return front[0];
    }

    // Function to find out the minimum path sum
    minTriangleSum(triangle) {
        // Get the number of rows in the triangle
        let n = triangle.length;
        
        // Return the minimum path sum
        return this.func(triangle, n);
    }
}

let triangle = [
    [1],
    [2, 3],
    [3, 6, 7],
    [8, 9, 6, 10]
];

// Create an instance of Solution class
let sol = new Solution();

// Call the minTriangleSum function and print result
console.log(sol.minTriangleSum(triangle));


// Complexity Analysis: 
// Time Complexity: O(N*N), where N is the number of rows. As the whole triangle is traversed once using two nested loops.

// Space Complexity:O(N)+O(N), As two external array of size ‘N’ is used to store the intermediate calculations of rows.