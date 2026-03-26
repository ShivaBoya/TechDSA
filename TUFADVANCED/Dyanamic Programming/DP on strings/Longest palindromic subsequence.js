// Longest palindromic subsequence
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string, Find the longest palindromic subsequence length in given string.



// A palindrome is a sequence that reads the same backwards as forward.

// A subsequence is a sequence that can be derived from another sequence by deleting some or no elements without changing the order of the remaining elements.


// Examples:
// Input: s = "eeeme"

// Output: 4

// Explanation: The longest palindromic subsequence is "eeee", which has a length of 4.

// Input: s = "annb"

// Output: 2

// Explanation: The longest palindromic subsequence is "nn", which has a length of 2.

// Input: s = "s"

// Output:
// 1
// 0

// Submit
// Constraints:
// 1 ≤ s.length ≤ 1000

// Similar Problems

// Hint 1
// "Define dp[i][j] as the length of the longest palindromic subsequence in s[i:j]. Recurrence Relation: If s[i] == s[j]: dp[i][j]=dp[i+1][j−1]+2 Otherwise, remove one character and take the maximum LPS found: dp[i][j]=max(dp[i+1][j],dp[i][j−1])"




//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20palindromic%20subsequence/-o5FRWAPl
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20palindromic%20subsequence/-ldC8tlOO




class Solution {
    /* Function to calculate the length of 
    the Longest Palindromic Subsequence */
    func(s1, s2) {
        const n = s1.length;
        const m = s2.length;

        // Declare a 2D DP array to store length of the LCS
        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        // Initialize first row and first column to 0
        for (let i = 0; i <= n; i++) {
            dp[i][0] = 0;
        }
        for (let i = 0; i <= m; i++) {
            dp[0][i] = 0;
        }

        // Fill in the DP array
        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                if (s1[ind1 - 1] === s2[ind2 - 1]) {
                    dp[ind1][ind2] = 1 + dp[ind1 - 1][ind2 - 1];
                } else {
                    dp[ind1][ind2] = Math.max(dp[ind1 - 1][ind2], dp[ind1][ind2 - 1]);
                }
            }
        }
        // The value at dp[n][m] contains length of the LCS
        return dp[n][m];
    }

    /* Function to calculate the length of 
    the Longest Palindromic Subsequence */
    longestPalinSubseq(s) {
        // Store a reversed copy of the string
        const t = s.split('').reverse().join('');

        /* Call the LCS function to find the 
        length of the Longest Common Subsequence */
        return this.func(s, t);
    }
}

// Main function to test the solution
const s = "bbabcbcab";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The Length of Longest Palindromic Subsequence is " + sol.longestPalinSubseq(s));

// Complexity Analysis:
// Time Complexity: O(N*N), Where N is the length of the given string. Two nested loops are used in order to solve this problem.

// Space Complexity: O(N*N), We are using an external array of size ‘(N*N)’.


//Space optimoization



class Solution {
    /* Function to calculate the length of 
    the Longest Palindromic Subsequence*/
    lcs(s1, s2) {
        const n = s1.length;
        const m = s2.length;

        /* Create two arrays to store the 
        previous and current rows of DP values */
        const prev = new Array(m + 1).fill(0);
        const cur = new Array(m + 1).fill(0);

        /* Base Case is covered as we have
        initialized the prev and cur to 0. */

        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                if (s1[ind1 - 1] === s2[ind2 - 1])
                    cur[ind2] = 1 + prev[ind2 - 1];
                else
                    cur[ind2] = Math.max(prev[ind2], cur[ind2 - 1]);
            }
            /* Update the prev array with current values */
            for (let k = 0; k <= m; k++) {
                prev[k] = cur[k];
            }
        }
        // The value at prev[m] contains length of LCS
        return prev[m];
    }

    longestPalinSubseq(s) {
        // Store a reversed copy of the string
        const t = s.split('').reverse().join('');

        /* Call the LCS function to find the 
        length of the Longest Common Subsequence */
        return this.lcs(s, t);
    }
}

const s = "bbabcbcab";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The Length of Longest Palindromic Subsequence is " + sol.longestPalinSubseq(s));


// Complexity Analysis:
// Time Complexity: O(N*N), Where N is the length of the given string. Two nested loops are used in order to solve this problem.

// Space Complexity: O(N), We are using an external array of size ‘N+1’ to store only two rows.
