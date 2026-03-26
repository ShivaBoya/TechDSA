// Minimum insertions to make string palindrome
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s, find the minimum number of insertions needed to make it a palindrome. A palindrome is a sequence that reads the same backward as forward. You can insert characters at any position in the string.


// Examples:
// Input: s = "abcaa"



// Output: 2



// Explanation: Insert 2 characters "c", and "b" to make "abcacba", which is a palindrome.

// Input: s = "ba"



// Output: 1



// Explanation: Insert "a" at the beginning to make "aba", which is a palindrome.

// Input: s = "madam"

// Output:
// 5
// 4
// 1
// 0

// Submit
// Constraints:
// 1 <= s.length <= 1000,
// s consists of only lowercase English letters

// Hint 1
// "The minimum insertions required to make s a palindrome is the number of characters not already part of the longest palindromic subsequence (LPS). Min Insertions=Length of s−Length of LPS(s)"

// Hint 2
// "Compute LCS(s, reverse(s)) using Dynamic Programming (DP). The LCS of s and reverse(s) gives the LPS of s because a palindrome reads the same forward and backward."




///Tabulation
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Minimum%20insertions%20to%20make%20string%20palindrome/-qO9BicKx

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Minimum%20insertions%20to%20make%20string%20palindrome/-DKvuWbzD

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Minimum%20insertions%20to%20make%20string%20palindrome/-QO0V0V2W

class Solution {
    /* Function to calculate the length 
    of the Longest Common Subsequence*/
    lcs(s1, s2) {
        const n = s1.length;
        const m = s2.length;

        const dp = Array.from(Array(n + 1), () => Array(m + 1).fill(0));

        // Initialize the first row and first column to 0
        for (let i = 0; i <= n; i++) {
            dp[i][0] = 0;
        }
        for (let i = 0; i <= m; i++) {
            dp[0][i] = 0;
        }

        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                if (s1[ind1 - 1] === s2[ind2 - 1])
                    dp[ind1][ind2] = 1 + dp[ind1 - 1][ind2 - 1];
                else
                    dp[ind1][ind2] = Math.max(dp[ind1 - 1][ind2], dp[ind1][ind2 - 1]);
            }
        }
        // Return the result
        return dp[n][m];
    }
    
    /* Function to calculate the length of 
    the Longest Palindromic Subsequence*/
    longestPalindromeSubsequence(s) {
        const t = s.split('').reverse().join('');
        return this.lcs(s, t);
    }
    
    /* Function to calculate the minimum insertions
    required to make a string palindrome*/
    minInsertion(s) {
        const n = s.length;
        const k = this.longestPalindromeSubsequence(s);

        /* The minimum insertions required is the
        difference between the string length and 
        its longest palindromic subsequence length*/
        return n - k;
    }
}

// Create an instance of Solution class
const sol = new Solution();

// Call minInsertion function and print the result
const s = "abcaa";
console.log("The Minimum insertions required to make string palindrome: " + sol.minInsertion(s));


// Complexity Analysis:
// Time Complexity: O(N*N), Where N is the length of the given string. As two nested loops are used to solve the problem.

// Space Complexity: O(N*N), We are using an external array of size (N*N).




//Space Optimoization






class Solution {
    /* Function to calculate the length 
    of the Longest Common Subsequence*/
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
    
    /* Function to calculate the length of 
    the Longest Palindromic Subsequence*/
    longestPalindromeSubsequence(s) {
        const t = s.split('').reverse().join('');
        return this.lcs(s, t);
    }
    
    /* Function to calculate the minimum insertions
    required to make a string palindrome*/
    minInsertion(s) {
        const n = s.length;
        const k = this.longestPalindromeSubsequence(s);

        /* The minimum insertions required is the
        difference between the string length and 
        its longest palindromic subsequence length*/
        return n - k;
    }
}

// Create an instance of Solution class
const sol = new Solution();

// Call minInsertion function and print the result
const s = "abcaa";
console.log("The Minimum insertions required to make string palindrome: " + sol.minInsertion(s));



// Complexity Analysis:
// Time Complexity: O(N*N), Where N is the length of the given string. As two nested loops are used to solve the problem.

// Space Complexity: O(N), We are using an external array of size ‘N+1’ to store only two rows.



