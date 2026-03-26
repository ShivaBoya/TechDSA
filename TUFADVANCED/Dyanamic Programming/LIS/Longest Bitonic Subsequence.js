// Longest Bitonic Subsequence
// 100
// Easy
// Hint
// IFQ
// Given an array arr of n integers, the task is to find the length of the longest bitonic sequence. A sequence is considered bitonic if it first increases, then decreases. The sequence does not have to be contiguous.


// Examples:
// Input: arr = [5, 1, 4, 2, 3, 6, 8, 7]

// Output: 6

// Explanation: The longest bitonic sequence is [1, 2, 3, 6, 8, 7] with length 6.

// Input: arr = [10, 20, 30, 40, 50, 40, 30, 20]

// Output: 8

// Explanation: The entire array is bitonic, increasing up to 50 and then decreasing.

// Input: arr = [12, 11, 10, 15, 18, 17, 16, 14]

// Output:
// 5
// 6
// 7
// 8

// Submit
// Constraints:
// 1 <= arr.length <= 103
// -106<= arr[i] <= 106

// Hint 1
// Instead of just tracking the increasing part, we also track the Longest Decreasing Subsequence (LDS) from each point.

// Hint 2
// For each index i, the length of the longest bitonic subsequence that peaks at i is LIS[i] + LDS[i] - 1. This is because the peak element at index i is counted in both sequences, so you subtract 1 to avoid double-counting.




class Solution {
    LongestBitonicSequence(arr) {
        let n = arr.length; // Size of the array 
        
        // LIS_dp[i] stores the length of LIS ending at index i
        let LIS_dp = new Array(n).fill(1);

        // To store the length of longest bitonic sequence
        let maxLen = 0;

        // Computing the LIS DP array 
        for (let i = 0; i < n; i++) {
            // For each previous index
            for (let prev = 0; prev < i; prev++) {
                /* If the element at index i can be
                 included in the LIS ending at prev index */
                if (arr[prev] < arr[i] && LIS_dp[i] < LIS_dp[prev] + 1) {
                    LIS_dp[i] = LIS_dp[prev] + 1; // Update the DP value
                }
            }
        }

        // LDS_dp[i] stores the length of LDS starting from index i
        let LDS_dp = new Array(n).fill(1);

        // Computing the LDS DP array 
        for (let i = n - 1; i >= 0; i--) {
            // For each previous index
            for (let prev = n - 1; prev > i; prev--) {
                /* If the element at index i can be
                 included in the LIS ending at prev index */
                if (arr[prev] < arr[i] && LDS_dp[i] < LDS_dp[prev] + 1) {
                    LDS_dp[i] = LDS_dp[prev] + 1; // Update the DP value
                }
            }
            
            // Update the maximum possible length of Longest Bitonic Sequence
            maxLen = Math.max(maxLen, LIS_dp[i] + LDS_dp[i] - 1);
        }
        
        return maxLen;
    }
}

// Example usage
const arr = [5, 1, 4, 2, 3, 6, 8, 7];
const sol = new Solution();
const lengthOfLongestBitonicSequence = sol.LongestBitonicSequence(arr);
console.log("The length of the Longest Bitonic Sequence is:", lengthOfLongestBitonicSequence);




// Complexity Analysis:
// Time Complexity: O(N2), where N is the size of given array.
// This is because of two nested loops - one for LIS calculation and the other for LDS calculation. And, each nested loop pair runs in O(N2) time.

// Space Complexity: O(N), to store the LIS and LDS lengths, each of size N.