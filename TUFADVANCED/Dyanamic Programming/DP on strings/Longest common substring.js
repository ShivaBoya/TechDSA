// Longest common substring
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings str1 and str2, find the length of their longest common substring.



// A substring is a contiguous sequence of characters within a string.


// Examples:
// Input: str1 = "abcde", str2 = "abfce"

// Output: 2

// Explanation: The longest common substring is "ab", which has a length of 2.

// Input: str1 = "abcdxyz", str2 = "xyzabcd"

// Output: 4

// Explanation: The longest common substring is "abcd", which has a length of 4.

// Input: str1 = "abcdef", str2 = "ghijkl"

// Output:
// 1
// 6
// 0
// 2

// Submit
// Constraints:
// n=str1.length
// m=str2.length
// 1<= n, m <=103
// str1 and str2 are in lowercase alphabet

// Hint 1
// Define dp[i][j] as the length of the longest common substring ending at str1[i-1] and str2[j-1].

// Hint 2
// "If str1[i-1] == str2[j-1]: dp[i][j]=dp[i−1][j−1]+1 Otherwise, reset dp[i][j] = 0 (since a substring must be contiguous). "





//Tabulation

class Solution {
    /* Function to find the length of 
    the Longest Common Substring (LCS) */
    longestCommonSubstr(str1, str2) {
        const n = str1.length;
        const m = str2.length;
    
        // Initialize a 2D DP table with dimensions
        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        // Initialize the answer variable
        let ans = 0;

        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= m; j++) {
                // Characters match, increment substring length
                if (str1[i - 1] === str2[j - 1]) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                    
                    /* Update the maximum substring 
                    length found so far */
                    ans = Math.max(ans, dp[i][j]);
                } else {
                    /* Characters don't match, 
                    substring length becomes 0 */
                    dp[i][j] = 0;
                }
            }
        }
        // Return the length of Longest Common Substring
        return ans;
    }
}

const s1 = "abcjklp";
const s2 = "acjkp";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The Length of Longest Common Substring is " + sol.longestCommonSubstr(s1, s2));


// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string S1 and M is the length of the string S2. As there are two nested loops, which is running for N*M.

// Space Complexity: O(N*M), We are using an external array of size ‘N*M’.






//Space Optimoization

class Solution {
    /* Function to find the length of 
    the Longest Common Substring (LCS) */
    longestCommonSubstr(str1, str2) {
        const n = str1.length;
        const m = str2.length;
    
        /* Initialize two arrays to store 
        previous and current row values */
        const prev = new Array(m + 1).fill(0);
        const cur = new Array(m + 1).fill(0);
        
        /* Initialize the answer variable to
        store the maximum LCS length found */
        let ans = 0;
    
        // Loop through both strings
        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= m; j++) {
                // Characters match, increment substring length
                if (str1[i - 1] === str2[j - 1]) {
                    const val = 1 + prev[j - 1];
                    cur[j] = val;
                    
                    /* Update the maximum substring
                    length found so far */
                    ans = Math.max(ans, val);
                } else {
                    /* Characters don't match,
                    substring length becomes 0 */
                    cur[j] = 0;
                }
                
            }
            /* Update the previous row with 
            the values of the current row */
            for (let k = 0; k <= m; k++) {
                prev[k] = cur[k];
            }
        }
        // Return the length of Longest Common Substring
        return ans;
    }
}
const s1 = "abcjklp";
const s2 = "acjkp";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The Length of Longest Common Substring is " + sol.longestCommonSubstr(s1, s2));





// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string S1 and M is the length of the string S2. As there are two nested loops, which is running for N*M.

// Space Complexity: O(M), We are using an external array of size ‘M+1’ to store only two rows.