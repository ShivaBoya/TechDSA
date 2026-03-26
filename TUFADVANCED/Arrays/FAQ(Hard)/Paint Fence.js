// Paint Fence
// 100
// Medium
// Companies
// Hint
// IFQ
// You are painting a fence of n posts with k different colors. You must paint the posts following these rules:



// Every post must be painted exactly one color.
// There cannot be three or more consecutive posts with the same color.
// Given the two integers n and k, return the number of ways you can paint the fence.


// Examples:
// Input: n = 3, k = 2

// Output: 6

// Explanation: All the possibilities are shown.

// Note that painting all the posts red or all the posts green is invalid because there cannot be three posts in a row with the same color.

// Input: n = 1, k = 1

// Output: 1

// Explanation: There is only one possibility.

// Input: n = 7, k = 2

// Output:
// 42
// 16
// 36
// 40

// Submit
// Constraints:
// 1 <= n <= 50

// 1 <= k <= 105

// The testcases are generated such that the answer is in the range [0, 231 - 1] for the given n and k.


// Similar Problems

// Hint 1
// Define dp[i] as the number of ways to paint i posts while satisfying the given conditions. There are two choices for each new post: Same as previous post → This is only allowed if the last two are different (dp[i - 1] case). Different from the previous post → Any of the remaining (k - 1) colors can be chosen.
https://static.takeuforward.org/premium/Medium/Paint%20Fence/recursion-4r_nUWVm
// Hint 2
// Transition Formula is dp[i] = (dp[i - 1] + dp[i - 2]) * (k - 1) For Optimization, Instead of O(n) space, we can use O(1) space by keeping track of only the last two
class Solution {
    numWays(n, k) {
        // Base case: if only 1 post, return k ways to paint it
        if (n === 1) return k;
        /* Base case: if 2 posts, each can
         be painted with k colors, so k*k ways */
        if (n === 2) return k * k;
        /* Recursive case: (k-1) choices for 
         current post, based on previous subproblems */
        return (k - 1) * (this.numWays(n - 1, k) + this.numWays(n - 2, k));
    }
}
const sol = new Solution();
const n = 3, k = 2;
console.log(`Number of ways: ${sol.numWays(n, k)}`);
