// Wildcard matching
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string str and a pattern pat, implement a pattern matching function that supports the following special characters:



// '?' Matches any single character.

// '*' Matches any sequence of characters (including the empty sequence).



// The pattern must match the entire string.


// Examples:
// Input: str = "xaylmz", pat = "x?y*z"

// Output: true

// Explanation: 

// The pattern "x?y*z" matches the string "xaylmz":

// - '?' matches 'a'

// - '*' matches "lm"

// - 'z' matches 'z'

// Input: str = "xyza", pat = "x*z"

// Output: false

// Explanation: 

// The pattern "x*z" does not match the string "xyza" because there is an extra 'a' at the end of the string that is not matched by the pattern.

// Input: str = "abc", par = "a?c"

// Output:
// true
// false

// Submit
// Constraints:
// 0 <= length of(str, pattern) <= 200

// Hint 1
// Define dp[i][j] as True if str[0:i] matches pat[0:j], otherwise False.

// Hint 2
// "If pat[j-1] == str[i-1] or pat[j-1] == '?', dp[i][j]=dp[i−1][j−1] If pat[j-1] == '*', dp[i][j]=dp[i−1][j](use ‘*‘ as a sequence) OR dp[i][j−1](ignore ‘*‘) Otherwise, dp[i][j] = False."




//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Wildcard%20matching/-VLFJ2Pd6
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Wildcard%20matching/-vlA6xR8O
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Wildcard%20matching/-drGEtSX7

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Wildcard%20matching/-2PHuDr78

/*It is pseudocode and it is not related 
to any specific programming language */
f(i, j){
    if(S1[i] == S2[j] || S1[i] == '?'){
        return f(i-1, j-1)
    }
    if(S1 == '*'){
        return f(i-1, j) || f(i, j-1)
    }
     else
        return false
}




class Solution {
    /* Function to check if a 
    substring of S1 contains only '*' */
    isAllStars(S1, i) {
        for (let j = 0; j <= i; j++) {
            if (S1[j] !== '*') {
                return false;
            }
        }
        return true;
    }

    /* Function to check if S1 matches 
    S2 using wildcard pattern matching*/
    wildcardMatchingUtil(S1, S2, i, j) {
        // Base Cases
        if (i < 0 && j < 0) {
            return true;
        }
        if (i < 0 && j >= 0) {
            return false;
        }
        if (j < 0 && i >= 0) {
            return this.isAllStars(S1, i);
        }

        /* If the characters at the current
        positions match or S1 has a '?'*/
        if (S1[i] === S2[j] || S1[i] === '?') {
            return this.wildcardMatchingUtil(S1, S2, i - 1, j - 1);
        }
        /* Two options: either '*' represents an
                empty string or it matches a character in S2*/
        if (S1[i] === '*') {
            return this.wildcardMatchingUtil(S1, S2, i - 1, j) ||
                   this.wildcardMatchingUtil(S1, S2, i, j - 1);
        }
        return false;
    }

    /* Function to check if 'Str' matches
    'pat' using wildcard pattern matching*/
    wildCard(str, pat) {
        let n = str.length;
        let m = pat.length;
        return this.wildcardMatchingUtil(pat, str, m - 1, n - 1);
    }
}

// Driver code
function main() {
    let S1 = "ab*cd";
    let S2 = "abdefcd";
    
    //Create an instance of Solution class
    let sol = new Solution();

    // Call wildcardMatching function and print the result
    if (sol.wildCard(S2, S1)) {
        console.log("String S1 and S2 do match");
    } else {
        console.log("String S1 and S2 do not match");
    }
}

main();



// Complexity Analysis:
// Time Complexity: Exponential

// Space Complexity: O(N+M), we are using a stack space of N+M.







//Momoization


https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Wildcard%20matching/-R6eQYz0s

class Solution {
    /* Function to check if a 
    substring of S1 contains only '*'*/
    isAllStars(S1, i) {
        for (let j = 0; j <= i; j++) {
            if (S1[j] !== '*')
                return false;
        }
        return true;
    }

    /* Function to check if S1 matches S2
    using wildcard pattern matching*/
    wildcardMatchingUtil(S1, S2, i, j, dp) {
        // Base Cases
        if (i < 0 && j < 0)
            return true;
        if (i < 0 && j >= 0)
            return false;
        if (j < 0 && i >= 0)
            return this.isAllStars(S1, i);

        /* If the result for this state has 
        already been calculated, return it*/
        if (dp[i][j] !== -1)
            return dp[i][j] === 1;

        /* If the characters at the current
        positions match or S1 has a '?'*/
        if (S1[i] === S2[j] || S1[i] === '?') {
            dp[i][j] = this.wildcardMatchingUtil(S1, S2, i - 1, j - 1, dp) ? 1 : 0;
            return dp[i][j] === 1;
        }
        if (S1[i] === '*') {
            /* Two options: either '*' represents an 
            empty string or it matches a character in S2*/
            const match = this.wildcardMatchingUtil(S1, S2, i - 1, j, dp) || this.wildcardMatchingUtil(S1, S2, i, j - 1, dp);
            dp[i][j] = match ? 1 : 0;
            return match;
        } else {
            dp[i][j] = 0;
            return false;
        }
    }

    /* Function to check if 'str' matches 
    'pat' using wildcard pattern matching*/
    wildCard(str, pat) {
        const n = str.length;
        const m = pat.length;

        /* Create a DP table for 
        memoization, initialized with -1*/
        const dp = Array.from({ length: m }, () => Array(n).fill(-1));

        return this.wildcardMatchingUtil(pat, str, m - 1, n - 1, dp);
    }
}

// Example usage
const S1 = "ab*cd";
const S2 = "abdefcd";

// Create an instance of Solution class
const sol = new Solution();

// Call wildcardMatching function and print the result
if (sol.wildCard(S2, S1))
    console.log("String S1 and S2 do match");
else
    console.log("String S1 and S2 do not match");


// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string S1 and M is the length of string S2. There are N*M states therefore at max ‘N*M’ new problems will be solved.

// Space Complexity: O(N*M) + O(N+M), We are using a recursion stack space(O(N+M)) and a 2D array (O(N*M)).




//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Wildcard%20matching/-hUCBzc39



class Solution {
    /* Function to check if 'str' matches 
    'pat' using wildcard pattern matching*/
    wildCard(str, pat) {
        const n = str.length;
        const m = pat.length;

        /* Create a DP table for 
        tabulation, initialized with false*/
        const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));

        // Base Case: empty pattern matches empty string
        dp[0][0] = true;

        // Base Case: pattern vs empty string
        for (let i = 1; i <= m; i++) {
            dp[i][0] = (pat[i - 1] === '*') && dp[i - 1][0];
        }

        // Fill the table
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                /* If the characters at the current
                positions match or pat has a '?'*/
                if (pat[i - 1] === str[j - 1] || pat[i - 1] === '?') {
                    dp[i][j] = dp[i - 1][j - 1];
                }
                else if (pat[i - 1] === '*') {
                    /* Two options: either '*' represents an 
                    empty string or it matches a character in str */
                    dp[i][j] = dp[i - 1][j] || dp[i][j - 1];
                }
                else {
                    dp[i][j] = false;
                }
            }
        }

        return dp[m][n];
    }
}

// Example usage
const S1 = "ab*cd";
const S2 = "abdefcd";

// Create an instance of Solution class
const sol = new Solution();

// Call wildcardMatching function and print the result
if (sol.wildCard(S2, S1))
    console.log("String S1 and S2 do match");
else
    console.log("String S1 and S2 do not match");



//     Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string S1 and M is the length of string S2. Two nested loops are used to run for N*M times.

// Space Complexity: O(N*M), As 2D array N*M is used.




//Space Optimaozation





class Solution {
    /* Function to check if 'str' matches 
    'pat' using wildcard pattern matching*/
    wildCard(str, pat) {
        const n = str.length;
        const m = pat.length;

        /* Create two DP rows for 
        tabulation, initialized with false*/
        let prev = new Array(n + 1).fill(false);
        let curr = new Array(n + 1).fill(false);

        // Base Case: empty pattern matches empty string
        prev[0] = true;

        // Base Case: pattern vs empty string
        for (let i = 1; i <= m; i++) {
            curr[0] = (pat[i - 1] === '*') && prev[0];

            for (let j = 1; j <= n; j++) {
                /* If the characters at the current
                positions match or pat has a '?'*/
                if (pat[i - 1] === str[j - 1] || pat[i - 1] === '?') {
                    curr[j] = prev[j - 1];
                }
                else if (pat[i - 1] === '*') {
                    /* Two options: either '*' represents an 
                    empty string or it matches a character in str */
                    curr[j] = prev[j] || curr[j - 1];
                }
                else {
                    curr[j] = false;
                }
            }

            // Move current row to previous for next iteration
            prev = [...curr];
        }

        return prev[n];
    }
}

// Example usage
const S1 = "ab*cd";
const S2 = "abdefcd";

// Create an instance of Solution class
const sol = new Solution();

// Call wildcardMatching function and print the result
if (sol.wildCard(S2, S1))
    console.log("String S1 and S2 do match");
else
    console.log("String S1 and S2 do not match");



//     Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string S1 and M is the length of string S2. As two nested loops are used, which runs for N*M times.

// Space Complexity: O(M), As array of size M+1 is used.