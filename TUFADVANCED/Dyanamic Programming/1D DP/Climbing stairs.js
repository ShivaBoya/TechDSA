// Climbing stairs
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer n, there is a staircase with n steps, starting from the 0th step. Determine the number of unique ways to reach the nth step, given that each move can be either 1 or 2 steps at a time.


// Examples:
// Input: n = 2

// Output: 2

// Explanation: There are 2 unique ways to climb to the 2nd step:

// 1) 1 step + 1 step

// 2) 2 steps

// Input: n = 3

// Output: 3

// Explanation: There are 3 unique ways to climb to the 3rd step:

// 1) 1 step + 1 step + 1 step

// 2) 2 steps + 1 step

// 3) 1 step + 2 steps

// Input: n = 1

// Output:
// 0
// 1
// 2
// 4

// Submit
// Constraints:
// 1 <= n <= 45

// Similar Problems

// Hint 1
// To solve this problem, consider the last step before reaching n. You could have arrived at step n either from n-1 (by taking a 1-step move) or from n-2 (by taking a 2-step move). Thus, the number of ways to reach step n is the sum of the ways to reach n-1 and n-2.

// Hint 2
// A naive recursive approach results in exponential time complexity (O(2^n)) due to repeated computations. Instead, we can use memoization (top-down) or dynamic programming (bottom-up) to compute results efficiently in O(n) time and O(n) space.



//Recursion

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/illustration-XMkSKhGT
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/-0cWD5u6B

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/-2N8YEpEh


class Solution {
    // Function to count total ways to reach nth stair
    climbStairs(n) {
        // Base case
        if (n === 0) return 1;
        if (n === 1) return 1;
        
        // Taking 1 step at a time
        let oneStep = this.climbStairs(n-1);
        
        // Taking 2 steps at a time
        let twoSteps = this.climbStairs(n-2);
        
        // Return total ways
        return oneStep + twoSteps;
    }
}

    let n = 3;
    
    // Create an instance of Solution class
    let sol = new Solution();
    
    // Print the answer
    console.log("The total number of ways:", sol.climbStairs(n));

// Complexity Analysis: 
// Time Complexity: O(2N), where N is the given number of stairs. The number of recursive calls roughly follows a Fibonacci-like sequence, where climbStairs(n) is approximately 2N. This is because each call branches into two more calls, leading to an exponential growth in the number of calls.

// Space Complexity:The space complexity of this recursive approach is O(n). This is because the maximum depth of the recursion stack can go up to n, due to the linear nature of the stack usage relative to the input size n.




//Memoization

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/illustration-So69lDdd



class Solution {
    func(n, dp){
        // Base condition
        if (n <= 1) {
            return 1;
        }
        
        // Check if the subproblem is already solved
        if (dp[n] !== -1) {
            return dp[n];
        }
        
        // Return the calculated value
        dp[n] = this.func(n-1, dp) + this.func(n-2, dp);
        return dp[n];
    }
    // Function to count total ways to reach nth stair
    climbStairs(n) {
        // Initialize dp array with -1
        let dp = Array(n+1).fill(-1);
        
        return this.func(n, dp);
    }
}
let n = 5;
    
// Create an instance of Solution class
let sol = new Solution();
    
// Print the answer
console.log("The total number of ways: " + sol.climbStairs(n));


// Complexity Analysis: 
// Time Complexity: O(N), where N is the given number of stairs. This is because we perform a linear number of operations relative to the input size n.

// Space Complexity:O(N)+O(N), We are using a recursion stack space O(N) and an array (again O(N)). Therefore total space complexity will be O(N) + O(N) ≈ O(N).











//Tabulation

class Solution {
    // Function to count total ways to reach nth stair
    climbStairs(n) {
        // Declare dp array of size n+1
        let dp = new Array(n + 1).fill(-1);

        // Insert the values of base conditions
        dp[0] = 1;
        dp[1] = 1;

        // Iterate and update every index of dp array
        for (let i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }

        // Return the answer
        return dp[n];
    }
}

let n = 3;

// Create an instance of Solution class
let sol = new Solution();

// Print the answer
console.log("The total number of ways:", sol.climbStairs(n));


// Complexity Analysis: 
// Time Complexity: O(N), where N is the given number of stairs. This is because we perform a linear number of operations relative to the input size N.

// Space Complexity:O(N), an additional array dp of size n + 1 is used to store intermediate results. Hence, the space complexity is O(N).


//Speed optimaization
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/-DTYN8Mt9



class Solution {
    // Function to count total ways to reach nth stair
    climbStairs(n) {
        /*Initialize two variables to 
        store previous results*/
        let prev2 = 1;
        let prev = 1;
        
        //Iterate and update the variables
        for (let i = 2; i <= n; i++) {
            let cur_i = prev2 + prev;
            prev2 = prev;
            prev = curr;
        }
        //Return the answer as prev
        return prev;
    }
}

    let n = 3;

    // Create an instance of Solution class
    let sol = new Solution();

    // Print the answer
    console.log("The total number of ways:", sol.climbStairs(n));


// Complexity Analysis: 
// Time Complexity: O(N), where N is the given number of stairs. This is because we perform a linear number of operations relative to the input size n.

// Space Complexity:O(1). As no extra space is being used here.
