// Maximum sum of non adjacent elements
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums of size n. Return the maximum sum possible using the elements of nums such that no two elements taken are adjacent in nums.



// A subsequence of array is a sequence that can be derived from the array by deleting some or no elements without changing the order of the remaining elements.


// Examples:
// Input: nums = [1, 2, 4]

// Output: 5

// Explanation: [1, 2, 4], the underlined elements are taken to get the maximum sum.

// Input: nums = [2, 1, 4, 9]

// Output: 11

// Explanation: [2, 1, 4, 9], the underlined elements are taken to get the maximum sum.

// Input: nums = [1, 7, 16, 8]

// Output:
// 17
// 24
// 23
// 15

// Submit
// Constraints:
// n == nums.length
// 1 <= n <= 105
// 0 <= nums[i] <= 1000

// Hint 1
// "Consider the two choices at each step i: Take nums[i] → Add nums[i] to the sum and skip the next element (i+1). Skip nums[i] → Move to the next element (i+1) without adding anything."

// Hint 2
// "Using dynamic programming (O(n)), we store the dp[] values to avoid redundant calculations. Further optimization reduces space complexity from O(n) to O(1), using two variables to track dp[i-1] and dp[i-2].



//Recursion

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Maximum%20sum%20of%20non%20adjacent%20elements/-iFYX5ENS


class Solution {
    
    // Function to solve the problem using recursion
    func(ind, arr) {
        // Base cases
        if (ind === 0) {
            return arr[ind];
        }
        if (ind < 0) {
            return 0;
        }

        // Choosing the current element
        let pick = arr[ind] + this.func(ind - 2, arr);

        // Skipping the current element
        let nonPick = 0 + this.func(ind - 1, arr);

        // Return the maximum
        return Math.max(pick, nonPick);
    }

    /* Function to calculate the maximum
    sum of non-adjacent elements */
    nonAdjacent(nums) {
        let ind = nums.length - 1;

        // Return the maximum sum
        return this.func(ind, nums);
    }
}
    let arr = [2, 1, 4, 9];

    // Create an instance of Solution class
    let sol = new Solution();

    // Call the nonAdjacent function and print the result
    console.log(sol.nonAdjacent(arr));


// Complexity Analysis: 
// Time Complexity: O(2N), where N is the given size of array. This is because each call branches into two more calls, leading to an exponential growth in the number of calls.

// Space Complexity:The space complexity of this recursive approach is O(n). This is because the maximum depth of the recursion stack can go up to n, due to the linear nature of the stack usage relative to the input size n.








//Memoization

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Maximum%20sum%20of%20non%20adjacent%20elements/-np06Dlxw


class Solution {
    // Function to solve the problem using memoization
    func(ind, arr, dp) {
        // Base cases
        if (ind === 0) {
            return arr[ind];
        }
        if (ind < 0) {
            return 0;
        }

        /* Check if the result for 'ind'
        has already been computed */
        if (dp[ind] !== -1) {
            return dp[ind];
        }

        // Choosing the current element
        let pick = arr[ind] + this.func(ind - 2, arr, dp);

        // Skipping the current element
        let nonPick = this.func(ind - 1, arr, dp);

        /* Store the result in dp 
        array and return the maximum */
        dp[ind] = Math.max(pick, nonPick);
        return dp[ind];
    }

    /*Function to calculate the maximum
    sum of non-adjacent elements*/
    nonAdjacent(nums) {
        let ind = nums.length - 1;

        // Initialize the dp array with -1
        let dp = new Array(ind + 1).fill(-1);

        // Return the maximum sum
        return this.func(ind, nums, dp);
    }
}
    let arr = [2, 1, 4, 9];

    // Create an instance of Solution class
    let sol = new Solution();

    // Call the nonAdjacent function and print the result
    console.log(sol.nonAdjacent(arr));

// Complexity Analysis: 
// Time Complexity: O(N), where N is the given size of array. The overlapping subproblems will return the answer in constant time O(1). As total subproblems can be at max N. Therefore it will take O(N).

// Space Complexity:O(N) + O(N), As stack space of O(N) and an dp array O(N) is used. Therefore total space complexity will be O(N) + O(N) ≈ O(N)





//Tabuation


class Solution {
    /* Function to calculate the maximum
    sum of nonAdjacent elements*/
    nonAdjacent(nums) {
        let n = nums.length;
        let dp = new Array(n).fill(0);
        
        // Base case
        dp[0] = nums[0];

        // Iterate through the elements of the array
        for (let i = 1; i < n; i++) {
            
            /* Calculate maximum value by either picking
            the current element or not picking it*/
            let pick = nums[i];
            if (i > 1)
                pick += dp[i - 2];
            let nonPick = dp[i - 1];

            // Store the maximum value in dp array
            dp[i] = Math.max(pick, nonPick);
        }

        /* The last element of the dp array
        will contain the maximum sum*/
        return dp[n - 1];
    }
}

let arr = [2, 1, 4, 9];

//Create an instance of Solution class
let sol = new Solution();

// Print the answer
// console.log(sol.nonAdjacent(arr));
// Complexity Analysis: 
// Time Complexity: O(N), where N is the given size of array. As each element of the array is processed exactly once in a single pass.

// Space Complexity:O(N), as an additional dp array is used, which stores results for each element of the array.




//Speed Optimaization
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/-DTYN8Mt9




class Solution {
    /* Function to calculate the maximum
    sum of nonAdjacent elements */
    nonAdjacent(nums) {
        let n = nums.length;
        let prev = nums[0];
        let prev2 = 0;

        for (let i = 1; i < n; i++) {
            // Maximum sum if we pick current element
            let pick = nums[i];

            if (i > 1) {
                // Add the maximum sum two elements ago
                pick += prev2;
            }
            // Maximum sum if we don't pick current element
            let nonPick = 0 + prev;

            // Maximum at the current element
            let cur_i = Math.max(pick, nonPick);

            prev2 = prev;
            prev = cur_i;
        }
        // Return the maximum sum
        return prev;
    }
}

let arr = [2, 1, 4, 9];

//Create an instance of Solution class
let sol = new Solution();

//Print the solution 
console.log(sol.nonAdjacent(arr));


// Complexity Analysis: 
// Time Complexity: O(N), where N is the given size of array. As each element of the array is processed exactly once in a single pass.

// Space Complexity:O(1), as there is no extra space used.
