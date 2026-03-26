// Frog jump with K distances
// 100
// Medium
// Companies
// Hint
// IFQ
// A frog wants to climb a staircase with n steps. Given an integer array heights, where heights[i] contains the height of the ith step, and an integer k.



// To jump from the ith step to the jth step, the frog requires abs(heights[i] - heights[j]) energy, where abs() denotes the absolute difference. The frog can jump from the ith step to any step in the range [i + 1, i + k], provided it exists. Return the minimum amount of energy required by the frog to go from the 0th step to the (n-1)th step.


// Examples:
// Input: heights = [10, 5, 20, 0, 15], k = 2

// Output: 15

// Explanation:

// 0th step -> 2nd step, cost = abs(10 - 20) = 10

// 2nd step -> 4th step, cost = abs(20 - 15) = 5

// Total cost = 10 + 5 = 15.

// Input: heights = [15, 4, 1, 14, 15], k = 3

// Output: 2

// Explanation:

// 0th step -> 3rd step, cost = abs(15 - 14) = 1

// 3rd step -> 4th step, cost = abs(14 - 15) = 1

// Total cost = 1 + 1 = 2.

// Input: heights = [15, 4, 1, 14, 15], k = 4

// Output:
// 2
// 0
// 1
// 12

// Submit
// Constraints:
// 1 <= n <= 104
// 1 <= k <= 10
// 0 <= heights[i] <= 104

// Hint 1
// At each step i, the frog can jump to any step in the range [i+1, i+k], as long as that step exists. This means that to determine the minimum energy required at step i, we check all previous steps up to k steps back and select the minimum energy path.

// Hint 2
// A brute-force recursive approach would try all possible paths, resulting in an exponential time complexity. Instead, we can use dynamic programming (DP) to compute results iteratively in O(n*k) time and O(n) space.


//Recursion


https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Frog%20jump%20with%20K%20distances/-6YIH4jWv

class Solution {
    //Helper function for recursion
    func(ind, heights, k) {
        //Base case
        if (ind === 0) {
            return 0;
        }
        
        //Initialize mmStep to INT_MAX
        let mmStep = Infinity;
        
        //Try all possible steps
        for (let j = 1; j <= k; j++) {
            
            //Check if ind-j is non negative
            if (ind - j >= 0) {
                let jump = this.func(ind - j, heights, k) + Math.abs(heights[ind] - heights[ind - j]);
                
                //Update the mimimum energy
                mmStep = Math.min(jump, mmStep);
            }
        }
        //Return the answer
        return mmStep;
    }
    
    /* Function to find the mimimum 
    energy to reach last stair*/
    frogJump(heights, k) {
        let ind = heights.length - 1;
        
        //Return the mimimum energy
        return this.func(ind, heights, k);
    }
}

    let heights = [15, 4, 1, 14, 15];
    let k = 3;
    
    // Create an instance of Solution class
    let sol = new Solution();
    
    // Print the answer
    console.log("Minimum energy:", sol.frogJump(heights, k));

// Complexity Analysis: 
// Time Complexity: O(kN),The function is called recursively for each index from N-1 down to 0, where N is the length of the heights array.

// Space Complexity:The space complexity of this recursive approach is O(N). This is because the maximum depth of the recursion stack can go up to n, due to the linear nature of the stack usage relative to the input size n.





//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Frog%20jump%20with%20K%20distances/-rOTHqapM





class Solution {
    // Helper function for recursion with memoization
    func(ind, heights, k, dp) {
        // Base case
        if (ind === 0) {
            return 0;
        }
        
        /* If the result for this index has been
        previously calculated, return it*/
        if (dp[ind] !== -1) {
            return dp[ind];
        }
        
        // Initialize mmStep to Infinity
        let mmStep = Infinity;
        
        // Try all possible jumps
        for (let j = 1; j <= k; j++) {
            // Check if ind - j is non-negative
            if (ind - j >= 0) {
                let jump = this.func(ind - j, heights, k, dp) + Math.abs(heights[ind] - heights[ind - j]);
                
                //Update the minimum energy
                mmStep = Math.min(jump, mmStep);
            }
        }
        
        // Store the result in dp array and return
        dp[ind] = mmStep;
        return dp[ind];
    }
    
    /* Function to find the minimum 
    energy to reach the last stair*/
    frogJump(heights, k) {
        let ind = heights.length - 1;
        
        /* Initialize a memoization array
        to store calculated results*/
        let dp = new Array(ind + 1).fill(-1);
        
        // Return the minimum energy
        return this.func(ind, heights, k, dp);
    }
}
    let heights = [15, 4, 1, 14, 15];
    let k = 3;
    
    // Create an instance of Solution class
    let sol = new Solution();
    
    // Print the answer
    console.log("Minimum energy:", sol.frogJump(heights, k));


// Complexity Analysis: 
// Time Complexity: O(k*N),The function is called recursively for each index from N-1 down to 0. For each index, the function explores up to k possible jumps, where N is the length of the heights array.

// Space Complexity:O(N)+O(N), We are using a recursion stack space O(N) and an array (again O(N)). Therefore total space complexity will be O(N) + O(N) ≈ O(N).


//Tabulation

class Solution {
    /* Function to find the minimum 
    energy to reach the last stair*/
    frogJump(heights, k) {
        let ind = heights.length;
        
        /* Initialize a memoization array 
        to store calculated results*/
        let dp = new Array(ind + 1).fill(-1);
        dp[0] = 0; // Base case
        
        // Loop through the array
        for (let i = 1; i < ind; i++) {
            let mmSteps = Infinity;
            
            // Loop to try all possible jumps from 1 to k
            for (let j = 1; j <= k; j++) {
                if (i - j >= 0) {
                    let jump = dp[i - j] + Math.abs(heights[i] - heights[i - j]);
                    mmSteps = Math.min(jump, mmSteps);
                }
            }
            
            dp[i] = mmSteps;
        }
        
        // Result is stored in the last element of dp
        return dp[ind - 1];
    }
}

    let heights = [15, 4, 1, 14, 15];
    let k = 3;
    
    // Create an instance of Solution class
    let sol = new Solution();
    
    // Print the answer
    console.log("Minimum energy:", sol.frogJump(heights, k));


//     Complexity Analysis: 
// Time Complexity: O(N*k), where N is the given size of given array. As for each element of the array, we are considering all possible steps from 1 to k.

// Space Complexity:O(N), an additional array dp of size n is used to store intermediate results. Hence, the space complexity is O(N).




//Speed optimaization


https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Frog%20jump%20with%20K%20distances/-tS-KwK5B


class Solution {
    /* Function to find the mimimum 
    energy to reach last stair*/
    frogJump(heights, k) {
        const n = heights.length;

        /* Use a rolling vector of size k 
        to store only last k dp values */
        const dp = new Array(k).fill(0);  // dp[i % k] stores the energy to reach stair i

        // Start filling the dp values from 1 to n-1
        for (let i = 1; i < n; i++) {
            let mmSteps = Infinity;

            // Loop to try all possible jumps from '1' to 'k'
            for (let j = 1; j <= k; j++) {
                if (i - j >= 0) {
                    let prevIndex = (i - j) % k;
                    let jump = dp[prevIndex] + Math.abs(heights[i] - heights[i - j]);

                    // Update the Minimum energy
                    mmSteps = Math.min(mmSteps, jump);
                }
            }

            // Store the current result in rolling vector
            dp[i % k] = mmSteps;
        }

        // Result is stored in the last index
        return dp[(n - 1) % k];
    }
}

// Example usage
const height = [15, 4, 1, 14, 15];
const k = 3;

// Create an instance of Solution class
const sol = new Solution();

// Print the answer
console.log("Minimum energy :", sol.frogJump(height, k));



