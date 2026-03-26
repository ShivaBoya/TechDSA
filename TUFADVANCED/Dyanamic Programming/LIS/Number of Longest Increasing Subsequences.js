// Number of Longest Increasing Subsequences
// 100
// Easy
// Hint
// IFQ
// Given an integer array nums, find the number of Longest Increasing Subsequences (LIS) in the array.


// Examples:
// Input: nums = [1, 3, 5, 4, 7]

// Output: 2

// Explanation: There are two LIS of length 4:

// [1, 3, 4, 7]

// [1, 3, 5, 7].

// Input: nums = [2, 2, 2, 2, 2]

// Output: 5

// Explanation: All elements are the same, so every single element can form an LIS of length 1. There are 5 such subsequences.

// Input: nums = [10, 9, 2, 5, 3, 7, 101, 18]

// Output:
// 3
// 4
// 5
// 6

// Submit
// Constraints:
// 1 <= nums.length <= 103
// -106 <= nums[i] <= 106

// Similar Problems

// Hint 1
// "We solve this using Dynamic Programming (DP) with two arrays: dp[i] → The length of the longest increasing subsequence ending at index i. count[i] → The number of LIS ending at index i."

// Hint 2
// "For each index i, iterate over all j < i: If nums[j] < nums[i]: If dp[j] + 1 > dp[i], update dp[i] and reset count[i] = count[j]. If dp[j] + 1 == dp[i], add count[j] to count[i]. Finally, sum up all count[i] where dp[i] equals the maximum LIS length."




class Solution {
    /* Function to count the number of LIS 
    present in the given array */
    numberOfLIS(nums) {
        const n = nums.length; // Size of the array 

        let ans = 0; // To store the result
        let maxLen = 0; // To store the length of longest LIS

        const dp = new Array(n).fill(1); // DP table
        const count = new Array(n).fill(1); // To store the count

        // Filling up the DP table
        for (let ind = 0; ind < n; ind++) {
            for (let prevInd = 0; prevInd < ind; prevInd++) {

                /* If the element at index i can be included
                in the LIS ending at index j */
                if (nums[prevInd] < nums[ind]) {

                    // If a longer LIS is found, update the values
                    if (dp[prevInd] + 1 > dp[ind]) {
                        dp[ind] = dp[prevInd] + 1;
                        count[ind] = count[prevInd];
                    }

                    // Else if a new way is found to form the LIS
                    else if (dp[prevInd] + 1 === dp[ind]) {
                        count[ind] += count[prevInd];
                    }
                }
            }

            // Store the maximum length
            maxLen = Math.max(maxLen, dp[ind]);
        }

        // Traverse the count array 
        for (let i = 0; i < n; i++) {
            // Count the longest LIS
            if (dp[i] === maxLen) ans += count[i];
        }

        return ans; // Return the result
    }
}

const arr = [1, 3, 5, 4, 7];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to count the number 
of LIS present in given array */
const ans = sol.numberOfLIS(arr);

// Output
console.log("The number of LIS present in the given array is:", ans);



// Complexity Analysis:
// Time Complexity: O(N2), where N is the size of the given array.
// Computing the DP array takes O(N2) time, and counting the longest LIS present takes O(N) time.

// Space Complexity: O(N), because of two arrays (dp and count) used, each of size N.