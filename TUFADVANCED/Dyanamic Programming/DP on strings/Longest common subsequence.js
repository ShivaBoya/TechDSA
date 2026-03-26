// Longest common subsequence
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings str1 and str2, find the length of their longest common subsequence.



// A subsequence is a sequence that appears in the same relative order but not necessarily contiguous and a common subsequence of two strings is a subsequence that is common to both strings.


// Examples:
// Input: str1 = "bdefg", str2 = "bfg"

// Output: 3

// Explanation: The longest common subsequence is "bfg", which has a length of 3.

// Input: str1 = "mnop", str2 = "mnq"

// Output: 2

// Explanation: The longest common subsequence is "mn", which has a length of 2.

// Input: str1 = "abc", str2 = "dafb"

// Output:
// 2
// 0
// 1
// 3

// Submit
// Constraints:
// n=str1.length
// m=str2.length
// 1<= n, m <=103
// str1 and str2 are in lowercase alphabet

// Similar Problems

// Hint 1
// Define dp[i][j] as the length of the LCS of the first i characters of str1 and the first j characters of str2.

// Hint 2
// If str1[i-1] == str2[j-1], the LCS extends dp[i][j]=1+dp[i−1][j−1]. Otherwise, we take the maximum LCS found by excluding either character dp[i][j]=max(dp[i−1][j],dp[i][j−1])




//Recursion

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20common%20subsequence/-KjTOr_7r

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20common%20subsequence/-UXO_PCVV
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20common%20subsequence/-a-mYavHw

/*It is pseudocode and it is not tied to
 any specific programming language.*/

f(ind1, ind2){
    if(s1[ind1] == s2[ind2])
        return 1 + f(ind1 - 1, ind2 - 1)
    else
        return 0 + max(f(ind1, ind2-1), f(ind1 - 1, ind2))
}

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20common%20subsequence/-RUBUDM8w

class Solution {
    /* Function to find the length of the
    Longest Common Subsequence (LCS)*/
    func(s1, s2, ind1, ind2) {
        // Base case
        if (ind1 < 0 || ind2 < 0)
            return 0;

        /* If the characters at the current 
        indices match, increment the LCS length*/
        if (s1[ind1] === s2[ind2])
            return 1 + this.func(s1, s2, ind1 - 1, ind2 - 1);
        else
            return Math.max(this.func(s1, s2, ind1, ind2 - 1), this.func(s1, s2, ind1 - 1, ind2));
    }

    /* Function to calculate the length
    of the Longest Common Subsequence*/
    lcs(str1, str2) {
        const n = str1.length;
        const m = str2.length;

        // Return the result
        return this.func(str1, str2, n - 1, m - 1);
    }
}

const s1 = "acd";
const s2 = "ced";

// Create an instance of Solution class
const sol = new Solution();

// Call the function to find and output
console.log("The Length of Longest Common Subsequence is", sol.lcs(s1, s2));


// Complexity Analysis: 
// Time Complexity: O(2N+M), Where N is the length of the given string.

// Space Complexity:O(N+M), As we are using a recursion stack space(O(N+M)).


//Memoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20common%20subsequence/-5vfnxb4Z


class Solution {
    /* Function to find the length of the
    Longest Common Subsequence (LCS)*/
    func(s1, s2, ind1, ind2, dp) {
        // Base case
        if (ind1 < 0 || ind2 < 0)
            return 0;

        /* If the result for this pair of indices
        is already calculated, return it*/
        if (dp[ind1][ind2] !== -1)
            return dp[ind1][ind2];

        /* If the characters at the current 
        indices match, increment the LCS length*/
        if (s1[ind1] === s2[ind2]){
            dp[ind1][ind2] = 1 + this.func(s1, s2, ind1 - 1, ind2 - 1, dp);
            return dp[ind1][ind2];
        }
        else{
            dp[ind1][ind2] = Math.max(this.func(s1, s2, ind1, ind2 - 1, dp), this.func(s1, s2, ind1 - 1, ind2, dp));
            return dp[ind1][ind2];
        }
    }

    /* Function to calculate the length
    of the Longest Common Subsequence*/
    lcs(str1, str2) {
        const n = str1.length;
        const m = str2.length;

        const dp = Array.from({ length: n }, () => Array(m).fill(-1));
        // Return the result
        return this.func(str1, str2, n - 1, m - 1, dp);
    }
}

const s1 = "acd";
const s2 = "ced";

// Create an instance of Solution class
const sol = new Solution();

// Call the function to find and output
console.log("The Length of Longest Common Subsequence is", sol.lcs(s1, s2));


// Complexity Analysis: 
// Time Complexity: O(N*M), N is the length of string S1 and M is the length of string S2. There are N*M states therefore at max ‘N*M’ new problems will be solved.

// Space Complexity:O(N*M) + O(N+M), We are using an auxiliary recursion stack space(O(N+M)) and a 2D array (O(N*M)).






//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Longest%20common%20subsequence/-mPEZNTWy

class Solution {
    /* Function to calculate the length
    of the Longest Common Subsequence */
    lcs(str1, str2) {
        const n = str1.length;
        const m = str2.length;
        
        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
        
        // Initialize the base cases
        for (let i = 0; i <= n; i++) {
            dp[i][0] = 0;
        }
        for (let i = 0; i <= m; i++) {
            dp[0][i] = 0;
        }

        // Fill in the DP table to calculate length of LCS
        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                
                // Characters match, increment LCS length
                if (str1[ind1 - 1] === str2[ind2 - 1])
                    dp[ind1][ind2] = 1 + dp[ind1 - 1][ind2 - 1];
                /* Characters don't match, consider
                the maximum from left or above*/
                else
                    dp[ind1][ind2] = Math.max(dp[ind1 - 1][ind2], dp[ind1][ind2 - 1]);
            }
        }
        // Return the length of Longest Common Subsequence
        return dp[n][m];
    }
}

const s1 = "acd";
const s2 = "ced";

// Create an instance of Solution class
const sol = new Solution();

// Call the function to find and output
console.log("The Length of Longest Common Subsequence is", sol.lcs(s1, s2));



// Complexity Analysis: 
// Time Complexity: O(N*M), N is the length of string S1 and M is the length of string S2. There are two nested loops which are running for N*M.

// Space Complexity:O(N*M), As a 2D array of size N*M is used.









//Space Optimaization




class Solution {
    /* Function to calculate the length
    of the Longest Common Subsequence */
    lcs(str1, str2) {
        const n = str1.length;
        const m = str2.length;
        
        /* Initialize two arrays to store the
        current and previous rows of the DP table*/
        const prev = new Array(m + 1).fill(0);
        const cur = new Array(m + 1).fill(0);

        /* Base case is covered as we have initialized
        the prev and cur arrays to 0.*/

        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                
                // Characters match, increment LCS length
                if (str1[ind1 - 1] === str2[ind2 - 1])
                    cur[ind2] = 1 + prev[ind2 - 1];
                else
                    cur[ind2] = Math.max(prev[ind2], cur[ind2 - 1]);
            }
            // Update the previous row with the current row
            for (let i = 0; i <= m; i++) {
                prev[i] = cur[i];
            }
        }
        // Return the length of Longest Common Subsequence
        return prev[m];
    }
}

const s1 = "acd";
const s2 = "ced";

// Create an instance of Solution class
const sol = new Solution();

// Call the function to find and output
console.log("The Length of Longest Common Subsequence is", sol.lcs(s1, s2));



// Complexity Analysis: 
// Time Complexity: O(N*M), N is the length of string S1 and M is the length of string S2. There are two nested loops which are running for N*M.

// Space Complexity:O(M), We are using an external array of size ‘M+1’ to store only two rows.


