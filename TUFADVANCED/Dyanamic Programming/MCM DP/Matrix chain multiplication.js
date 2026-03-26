// Matrix chain multiplication
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a chain of matrices A1, A2, A3,.....An, you have to figure out the most efficient way to multiply these matrices. In other words, determine where to place parentheses to minimize the number of multiplications.



// Given an array nums of size n. Dimension of matrix Ai ( 0 < i < n ) is nums[i - 1] x nums[i].Find a minimum number of multiplications needed to multiply the chain.


// Examples:
// Input : nums = [10, 15, 20, 25]

// Output : 8000

// Explanation : There are two ways to multiply the chain - A1*(A2*A3) or (A1*A2)*A3.

// If we multiply in order- A1*(A2*A3), then number of multiplications required are 11250.

// If we multiply in order- (A1*A2)*A3, then number of multiplications required are 8000.

// Thus minimum number of multiplications required is 8000.

// Input : nums = [4, 2, 3]

// Output : 24

// Explanation : There is only one way to multiply the chain - A1*A2.

// Thus minimum number of multiplications required is 24.

// Input : nums = [1, 2, 3, 4, 5]

// Output:
// 36
// 38
// 40
// 42

// Submit
// Constraints:
// 2 <= n <= 100
// 1 <= nums[i] <= 100

// Hint 1
// "Define dp[i][j] as the minimum number of scalar multiplications required to multiply matrices from Ai to Aj. The goal is to find optimal parenthesization that minimizes multiplications."

// Hint 2
// "We try every possible split point k where Ai...Ak is multiplied first, followed by Ak+1...Aj. The cost of multiplying these two subchains, plus the cost of multiplying the resulting matrices, is: dp[i][j]= i≤k






//Recursion

https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-3KHt3vLA
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-1ljmsfKD
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-U8ocsaja
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-HhqRvb-y
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-ndmklJEN
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-cVJvfk-2
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-3E-dhICV
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Matrix%20chain%20multiplication/-7dd1YBva

class Solution {

    /* Recursive function to compute the 
    minimum cost of matrix multiplication*/
    func(arr, i, j) {
        /* Base case: When there is only one
        matrix, no multiplication is needed*/
        if (i === j) return 0;

        let mini = Infinity;

        // Partition the matrices between i and j
        for (let k = i; k <= j - 1; k++) {
            /* Compute the cost of multiplying matrices 
            from i to k and from k+1 to j and add cost
            of multiplying the two resulting matrices*/
            const ans = this.func(arr, i, k) + this.func(arr, k + 1, j) + arr[i - 1] * arr[k] * arr[j];
            
            // Update the minimum cost
            mini = Math.min(mini, ans);
        }
        return mini;
    }

    /* Function to set up the parameters
    and call the recursive function*/
    matrixMultiplication(nums) {
        const N = nums.length;

        // Starting index of the matrix chain
        const i = 1;
        
        // Ending index of the matrix chain
        const j = N - 1;

        // Call the recursive function
        return this.func(nums, i, j);
    }
}

const arr = [10, 20, 30, 40, 50];

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log(`The minimum number of operations is ${sol.matrixMultiplication(arr)}`);

// Complexity Analysis: 
// Time Complexity: Exponential.

// Space Complexity: O(N), As we are using auxiliary stack space.




//Momoizatiin

class Solution {
    constructor() {
        this.dp = null;
    }

    /* Recursive function to compute the 
    minimum cost of matrix multiplication*/
    func(arr, i, j) {
        /* Base case: When there is only one
        matrix, no multiplication is needed*/
        if (i === j) return 0;
        
        // Check if the subproblem is already calculated
        if (this.dp[i][j] !== -1) return this.dp[i][j];

        let mini = Infinity;

        // Partition the matrices between i and j
        for (let k = i; k <= j - 1; k++) {
            /* Compute the cost of multiplying 
            matrices from i to k and from k+1 to j*/
            const ans = this.func(arr, i, k) + this.func(arr, k + 1, j) + arr[i - 1] * arr[k] * arr[j];
            
            // Update the minimum cost
            mini = Math.min(mini, ans);
        }

        // Store and return the minimum cost found
        this.dp[i][j] = mini;
        return mini;
    }

    /* Function to set up the parameters 
    and call the recursive function*/
    matrixMultiplication(nums) {
        const N = nums.length;

        // Starting index of the matrix chain
        const i = 1;
        
        // Ending index of the matrix chain
        const j = N - 1;

        this.dp = Array.from({ length: N }, () => Array(N).fill(-1));

        // Call the recursive function
        return this.func(nums, i, j);
    }
}

const arr = [10, 20, 30, 40, 50];

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log(`The minimum number of operations is ${sol.matrixMultiplication(arr)}`);



// Complexity Analysis: 
// Time Complexity: O(N*N*N), There are N*N states and we explicitly run a loop inside the function which will run for N times, therefore at max ‘N*N*N’ new problems will be solved.

// Space Complexity:O(N*N) + O(N). We are using an auxiliary recursion stack space O(N) and a 2D array O(N*N).



//Tabulation





class Solution {
    matrixMultiplication(nums) {
        const n = nums.length;
        const dp = Array.from({ length: n }, () => Array(n).fill(Infinity));

        // A single matrix needs no multiplication cost
        for (let i = 1; i < n; i++) {
            dp[i][i] = 0;
        }

        // Filling the dp array
        for (let length = 2; length < n; length++) { // length of the chain
            for (let i = 1; i <= n - length; i++) {
                let j = i + length - 1;
                for (let k = i; k < j; k++) {
                    let cost = dp[i][k] + dp[k + 1][j] + nums[i - 1] * nums[k] * nums[j];
                    if (cost < dp[i][j]) {
                        dp[i][j] = cost;
                    }
                }
            }
        }

        // The result is in dp[1][n-1]
        return dp[1][n - 1];
    }
}

// Main method to test the solution
const sol = new Solution();
const nums = [10, 15, 20, 25];
console.log(sol.matrixMultiplication(nums)); // Output should be 8000



// Complexity Analysis
// Time Complexity: O(N^3) due to three nested loops

// Space Complexity: O(N^2) for the dp array storage

