// Frog Jump
// 100
// Medium
// Companies
// Hint
// IFQ
// A frog wants to climb a staircase with n steps. Given an integer array heights, where heights[i] contains the height of the ith step.



// To jump from the ith step to the jth step, the frog requires abs(heights[i] - heights[j]) energy, where abs() denotes the absolute difference. The frog can jump from any step either one or two steps, provided it exists. Return the minimum amount of energy required by the frog to go from the 0th step to the (n-1)th step.


// Examples:
// Input: heights = [2, 1, 3, 5, 4]

// Output: 2

// Explanation: One possible route can be,

// 0th step -> 2nd Step = abs(2 - 3) = 1

// 2nd step -> 4th step = abs(3 - 4) = 1

// Total = 1 + 1 = 2.

// Input: heights = [7, 5, 1, 2, 6]

// Output: 9

// Explanation: One possible route can be,

// 0th step -> 1st Step = abs(7 - 5) = 2

// 1st step -> 3rd step = abs(5 - 2) = 3

// 3rd step -> 4th step = abs(2 - 6) = 4

// Total = 2 + 3 + 4 = 9.

// Input: nums = [3, 10, 3, 11, 3]

// Output:
// 8
// 7
// 0
// 1

// Submit
// Constraints:
// 1 <= n <= 104
// 0 <= heights[i] <= 104

// Similar Problems

// Hint 1
// "At each step i, the frog has two choices: Jump from i-1 to i (cost: abs(heights[i] - heights[i-1])). Jump from i-2 to i (cost: abs(heights[i] - heights[i-2]), if i-2 exists)."

// Hint 2
// A recursive approach with memoization avoids recomputing overlapping subproblems but still has O(n) space complexity. Instead, we can use an iterative bottom-up dynamic programming (DP) approach in O(n) time while reducing space to O(1) by keeping track of only the last two computed values.





//Recursin
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Frog%20Jump/-2SnwYmne


class Solution {
    // Helper function to compute the minimum energy required recursively
    _frogJump(heights, ind) {
        // Base case: if the frog is at the first step
        if (ind === 0) {
            return 0;
        }

        // Recursively calculate the energy required to jump to the current step from the previous step
        let jumpOne = this._frogJump(heights, ind - 1) + Math.abs(heights[ind] - heights[ind - 1]);

        // Initialize jumpTwo to a large value
        let jumpTwo = Infinity;

        // If possible, recursively calculate the energy required to jump to the current step from two steps back
        if (ind > 1) {
            jumpTwo = this._frogJump(heights, ind - 2) + Math.abs(heights[ind] - heights[ind - 2]);
        }

        // Return the minimum energy required to reach the current step
        return Math.min(jumpOne, jumpTwo);
    }

    // Main function to calculate the minimum energy required
    frogJump(heights) {
        const n = heights.length;
        return this._frogJump(heights, n - 1);
    }
}

// Main function to demonstrate usage
const sol = new Solution();
const heights = [2, 1, 3, 5, 4];
const result = sol.frogJump(heights);
console.log("Minimum energy required:", result);


// Complexity Analysis
// Time Complexity: O(2N), where N is the number of stairs. In each recursive call, there are two choices available that makes the overall time complexity as O(2N).

// Space Complexity: O(N) due to the recursion stack and the storage of intermediate results.




//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Frog%20Jump/-zHhhldBs






class Solution {
    solve(ind, heights, dp) {
        // Base case
        if (ind === 0) return 0; 
        // Memoized result
        if (dp[ind] !== -1) return dp[ind]; 

        const jumpOne = this.solve(ind - 1, heights, dp) + Math.abs(heights[ind] - heights[ind - 1]);
        let jumpTwo = Infinity;
        if (ind > 1)
            jumpTwo = this.solve(ind - 2, heights, dp) + Math.abs(heights[ind] - heights[ind - 2]);

        // Store and return result
        dp[ind] = Math.min(jumpOne, jumpTwo); 
        return dp[ind];
    }

    frogJump(heights) {
        const n = heights.length;
        const dp = Array(n).fill(-1);
        // Start solving from the last stair
        return this.solve(n - 1, heights, dp); 
    }
}

// Testing the solution
const heights = [30, 10, 60, 10, 60, 50];
const sol = new Solution();
// Output the result
console.log(sol.frogJump(heights)); 


// Complexity Analysis
// Time Complexity O(N) due to the recursion with memoization and the linear loop for initialization

// SpaceComplexity O(N) for the memoization array used to store intermediate results




//Tabulation

class Solution {
    frogJump(heights) {
        const n = heights.length;
        const dp = Array(n).fill(-1);
        dp[0] = 0; // Base case

        // Iterative calculation
        for (let ind = 1; ind < n; ind++) {
            const jumpOne = dp[ind - 1] + Math.abs(heights[ind] - heights[ind - 1]);
            let jumpTwo = Infinity;
            if (ind > 1)
                jumpTwo = dp[ind - 2] + Math.abs(heights[ind] - heights[ind - 2]);
            // Store minimum energy for this stair
            dp[ind] = Math.min(jumpOne, jumpTwo); 
        }
        // Return the minimum energy required to reach the last stair
        return dp[n - 1]; 
    }
}

// Testing the solution
const heights = [30, 10, 60, 10, 60, 50];
const sol = new Solution();
console.log(sol.frogJump(heights)); // Output the result

// Complexity Analysis
// Time Complexity: O(N), where n is the number of stairs.

// Space Complexity: O(N), due to the storage required for the dp array.







//Speed Optimaization


https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/-DTYN8Mt9


class Solution {
    frogJump(heights) {
        const n = heights.length;
        // Initialize for base cases
        let prev = 0, prev2 = 0; 

        // Iterative calculation
        for (let i = 1; i < n; i++) {
            const jumpOne = prev + Math.abs(heights[i] - heights[i - 1]);
            let jumpTwo = Infinity;
            if (i > 1)
                jumpTwo = prev2 + Math.abs(heights[i] - heights[i - 2]);
            
            // Minimum energy for current stair
            const cur_i = Math.min(jumpOne, jumpTwo);
            // Update previous values
            prev2 = prev; 
            prev = cur_i;
        }
        // Return the minimum energy required to reach the last stair
        return prev; 
    }
}

// Testing the solution
const heights = [30, 10, 60, 10, 60, 50];
const sol = new Solution();
// Output the result
console.log(sol.frogJump(heights)); 


// Complexity Analysis
// Time Complexity: O(N), where n is the number of stairs.

// Space Complexity: O(1), as only two variables are used to store the last two energy values.


