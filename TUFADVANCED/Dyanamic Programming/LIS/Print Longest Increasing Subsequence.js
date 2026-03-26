// Print Longest Increasing Subsequence
// 100
// Medium
// Hint
// IFQ
// Given an array of n integers arr, return the Longest Increasing Subsequence (LIS) that is Index-wise Lexicographically Smallest.



// The Longest Increasing Subsequence (LIS) is the longest subsequence where all elements are in strictly increasing order.

// A subsequence A1 is Index-wise Lexicographically Smaller than another subsequence A2 if, at the first position where A1 and A2 differ, the element in A1 appears earlier in the array arr than corresponding element in S2.



// Your task is to return the LIS that is Index-wise Lexicographically Smallest from the given array.


// Examples:
// Input: arr = [10, 22, 9, 33, 21, 50, 41, 60, 80]

// Output: [10, 22, 33, 50, 60, 80]

// Explanation: The LIS is [10, 22, 33, 50, 60, 80] and it is the lexicographically smallest.

// Input: arr = [1, 3, 2, 4, 6, 5]

// Output: [1, 3, 4, 6]

// Explanation: Possible LIS sequences are [1, 3, 4, 6] and [1, 2, 4, 6]. Since [1, 3, 4, 6] is Index-wise Lexicographically Smaller, it is the result.

// Input: arr = [5, 6, 1, 2, 3, 4, 7]

// Output:
// [1,3,4,7]
// [1,2,4,3,7]
// [1,2,3,4,7]
// [2,3,7,4]

// Submit
// Constraints:
// 1 <= arr.length <= 103
// -106 <= arr[i] <= 106

// Hint 1
// "Define dp[i] as the length of the LIS ending at arr[i]. Define parent[i] to track the previous element in the LIS path. Find the maximum LIS length. Backtrack using parent[i] to reconstruct the sequence. "

// Hint 2
// "Instead of using dp[i], maintain a sorted array (sub) where: Each element in sub represents the smallest ending element of an increasing subsequence of a certain length. Use Binary Search (lower_bound) to find the position where arr[i] should replace an element in sub."



class Solution {
    longestIncreasingSubsequence(arr) {
        const n = arr.length; // Size of the array 

        let ans = []; // To store the LIS
        let dp = new Array(n).fill(1); // DP array 
        let parent = new Array(n); // Array to keep record of the parent

        // To store the index of last element in the LIS
        let lastIndex = 0; 

        // To store the length of LIS
        let maxLen = 0;

        // Computing the DP array 
        for (let i = 0; i < n; i++) {
            parent[i] = i; // Assign the parent to itself

            // For each previous index
            for (let prevInd = 0; prevInd < i; prevInd++) {

                // If the element at index i can be included in the LIS ending at index j
                if (arr[prevInd] < arr[i] && dp[i] < dp[prevInd] + 1) {

                    dp[i] = dp[prevInd] + 1; // Update the DP value
                    parent[i] = prevInd; // Store the parent
                }
            }

            // If a longer LIS is found, update the values
            if (dp[i] > maxLen) {
                lastIndex = i;
                maxLen = dp[i];
            }
        }

        // Backtracking
        let i = lastIndex;

        // Until we reach an index which is its own parent
        while (parent[i] !== i) {
            ans.push(arr[i]); // Add the element at current index
            i = parent[i];
        }
        ans.push(arr[i]); // Adding the last element 

        // Reverse to get the LIS
        ans.reverse();

        // Return the computed result
        return ans;
    }
}

const arr = [10, 22, 9, 33, 21, 50, 41, 60, 80];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to find the 
longest increasing subsequence */
const ans = sol.longestIncreasingSubsequence(arr);

// Output
console.log("The longest increasing subsequence for the given array is:", ...ans);




// Complexity Analysis:
// Time Complexity: O(N2), where N is the size of the given array.
// Computing the DP array takes O(N2) time, and backtracking the LIS takes O(N) time.

// Space Complexity: O(N), because of two arrays (dp and parent) used, each of size N.