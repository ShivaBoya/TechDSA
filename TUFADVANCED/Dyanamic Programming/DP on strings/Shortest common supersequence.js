// Shortest common supersequence
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings str1 and str2, find the shortest common supersequence.



// The shortest common supersequence is the shortest string that contains both str1 and str2 as subsequences.


// Examples:
// Input: str1 = "mno", str2 = "nop"

// Output: "mnop"

// Explanation: The shortest common supersequence is "mnop". It contains "mno" as the first three characters and "nop" as the last three characters, thus including both strings as subsequences.

// Input: str1 = "dynamic", str2 = "program"

// Output: "dynprogramic"

// Explanation: The shortest common supersequence is "dynprogramic". It includes all characters from both "dynamic" and "program", with minimal overlap. For example, "dynamic" appears as "dyn...amic" and "program" appears as "...program..." within "dynprogramic".

// Input: str1 = "apple", str2 = "orange"

// Output:
// 'orangeapple'
// 'orapplnge'
// 'oraplnge'
// 'orapplange'

// Submit
// Constraints:
// 1 <= str1.length, str2.length <= 1000
// str1 and str2 consist of lowercase English letters.

// Similar Problems

// Hint 1
// "The Shortest Common Supersequence (SCS) must contain both str1 and str2 as subsequences. The LCS of str1 and str2 represents the common part that appears only once in the SCS. The extra characters in str1 and str2 (not in the LCS) must be included."

// Hint 2
// "SCS Length=len(str1)+len(str2)−LCS(str1,str2) Compute LCS(str1, str2). Use it to construct the SCS string."





//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-MvJHh9oo

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-dqLcPqO2

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-q7tXX-J4

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-uwXkYfD8

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-5MGjUL0S
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-qqsWcIuE
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-Sn9Yowce
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-OUtqBdDe
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/--t39qeHV
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Shortest%20common%20supersequence/-THFmSSoL


class Solution {
    // Function to find the shortest common supersequence
    shortestCommonSupersequence(str1, str2) {
        let n = str1.length;
        let m = str2.length;

        // Create a DP table initialized to 0
        let dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        // Initialize the first row and column of DP table
        for (let i = 0; i <= n; i++) {
            dp[i][0] = 0;
        }
        for (let i = 0; i <= m; i++) {
            dp[0][i] = 0;
        }

        // Fill the DP table
        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                if (str1[ind1 - 1] === str2[ind2 - 1])
                    dp[ind1][ind2] = 1 + dp[ind1 - 1][ind2 - 1];
                else
                    dp[ind1][ind2] = Math.max(dp[ind1 - 1][ind2], dp[ind1][ind2 - 1]);
            }
        }

        // Reconstruct the shortest supersequence from DP table
        let len = dp[n][m];
        let i = n;
        let j = m;

        let index = len - 1;
        let ans = "";

        // Build the shortest supersequence by backtracking
        while (i > 0 && j > 0) {
            if (str1[i - 1] === str2[j - 1]) {
                ans += str1[i - 1];
                index--;
                i--;
                j--;
            } else if (dp[i - 1][j] > dp[i][j - 1]) {
                ans += str1[i - 1];
                i--;
            } else {
                ans += str2[j - 1];
                j--;
            }
        }

        // Add remaining characters from str1 or str2
        while (i > 0) {
            ans += str1[i - 1];
            i--;
        }
        while (j > 0) {
            ans += str2[j - 1];
            j--;
        }

        // Reverse the result since we built it backwards
        return ans.split('').reverse().join('');
    }
}

let s1 = "brute";
let s2 = "groot";

// Create an instance of Solution class
let sol = new Solution();

// Print the result
console.log("The Longest Common Supersequence is " + sol.shortestCommonSupersequence(s1, s2));




// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string str1 and M is the length of string str2. As there are two nested loops, the time complexity will be O(N*M).

// Space Complexity: O(N*M), We are using an external array of size (N*M).