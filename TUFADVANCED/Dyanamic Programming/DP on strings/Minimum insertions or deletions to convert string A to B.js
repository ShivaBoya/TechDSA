// Minimum insertions or deletions to convert string A to B
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings str1 and str2, find the minimum number of insertions and deletions in string str1 required to transform str1 into str2.



// Insertion and deletion of characters can take place at any position in the string.


// Examples:
// Input: str1 = "kitten", str2 = "sitting"

// Output: 5

// Explanation: To transform "kitten" to "sitting", delete "k" and insert "s" to get "sitten", then insert "i" to get "sittin", and insert "g" at the end to get "sitting".

// Input: str1 = "flaw", str2 = "lawn"

// Output: 2

// Explanation: To transform "flaw" to "lawn", delete "f" and insert "n" at the end. Hence minimum number of operations required is 2".

// Input: str1 = "abcdef", str2 = "ghijkl"

// Output:
// 10
// 9
// 12
// 11

// Submit
// Constraints:
// 1 ≤ str1.length, str2.length ≤ 1000

// Similar Problems

// Hint 1
// "Instead of transforming str1 into str2 directly, find their Longest Common Subsequence (LCS). The LCS represents the common part that should remain unchanged. The rest of the characters in str1 must be deleted, and the missing characters from str2 must be inserted."

// Hint 2
// "Min Deletions=len(str1)−LCS(str1,str2) Min Insertions=len(str2)−LCS(str1,str2) Total Operations=Min Insertions+Min Deletions"





//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Minimum%20insertions%20or%20deletions%20to%20convert%20string%20A%20to%20B/-ZO2NkCPE
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Minimum%20insertions%20or%20deletions%20to%20convert%20string%20A%20to%20B/-ws-CsAhZ

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Minimum%20insertions%20or%20deletions%20to%20convert%20string%20A%20to%20B/-2OL4oUXJ




class Solution {
    /* Function to calculate the length 
    of the Longest Common Subsequence*/
    lcs(s1, s2) {
        const n = s1.length;
        const m = s2.length;
        
        // Initialize the DP table
        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
        
        // Fill in the DP table to calculate length of LCS
        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                
                // Characters match, increment LCS length
                if (s1[ind1 - 1] === s2[ind2 - 1])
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
    /* Function to calculate the minimum insertions
    required to make a string palindrome*/
    minOperations(str1, str2) {
        const n = str1.length;
        const m = str2.length;
    
        /* Calculate the length of the longest 
        common subsequence between str1 and str2*/
        const k = this.lcs(str1, str2);
    
        /* Calculate the minimum operations
        required to convert str1 to str2*/
        return (n - k) + (m - k);
    }
}

// Create an instance of Solution class
const sol = new Solution();

// Call minOperations function and print the result
const str1 = "abcd";
const str2 = "anc";
console.log("The Minimum operations required to convert str1 to str2: " + sol.minOperations(str1, str2));



// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string str1 and M is the length of str2. As we are using nested loops to solve the problem.

// Space Complexity: O(N*M), We are using an external array of size (N*M).



//Space Optimoization





class Solution {
    /* Function to calculate the length 
    of the Longest Common Subsequence*/
    lcs(s1, s2) {
        const n = s1.length;
        const m = s2.length;

        /* Create two arrays to store the 
        previous and current rows of DP values*/
        const prev = new Array(m + 1).fill(0);
        const cur = new Array(m + 1).fill(0);

        /* Base Case is covered as we have
        initialized the prev and cur to 0.*/

        for (let ind1 = 1; ind1 <= n; ind1++) {
            for (let ind2 = 1; ind2 <= m; ind2++) {
                if (s1[ind1 - 1] === s2[ind2 - 1])
                    cur[ind2] = 1 + prev[ind2 - 1];
                else
                    cur[ind2] = Math.max(prev[ind2], cur[ind2 - 1]);
            }
            // Update the prev array with current values
            prev.splice(0, prev.length, ...cur);
        }
        // The value at prev[m] contains length of LCS
        return prev[m];
    }
    /* Function to calculate the minimum insertions
    required to make a string palindrome*/
    minOperations(str1, str2) {
        const n = str1.length;
        const m = str2.length;

        /* Calculate the length of the longest 
        common subsequence between str1 and str2*/
        const k = this.lcs(str1, str2);

        /* Calculate the minimum operations
        required to convert str1 to str2*/
        return (n - k) + (m - k);
    }
}
const str1 = "abcd";
const str2 = "anc";

// Create an instance of Solution class
const sol = new Solution();

// Call minOperations function and print the result
console.log("The Minimum operations required to convert str1 to str2: " + sol.minOperations(str1, str2));




// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string str1 and M is the length of str2. As we are using nested loops to solve the problem.

// Space Complexity: O(M), We are using an external array of size ‘M+1’ to store only two rows.