// KMP Algorithm or LPS array
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings, one is a text string, text, and the other is a pattern string, pattern. Find and print the indices of all the occurrences of the pattern string within the text string. Use 0-based indexing for the indices, and ensure that the indices are in ascending order. If the pattern does not occur in the text, return an empty list.



// Implement this solution using the Knuth-Morris-Pratt (KMP) algorithm for efficient pattern matching.


// Examples:
// Input: text = "abracadabra", pattern = "abra"



// Output: 0 7



// Expalanation : The pattern "abra" appears at the 0st and 7th positions in the text "abracadabra".

// Input: text = "abcabcabc", pattern = "abc"



// Output: 0 3 6



// Expalanation : The pattern "abc" appears at the 0st, 3th, and 6th positions in the text "abcabcabc".

// Input: text = "daad", pattern = "aa"

// Output:
// 0
// 1
// 0 1
// 1 2

// Submit
// Constraints:
// 1<= text.length, pattern.length <=5*104

// Similar Problems

// Hint 1
// "Use two pointers: one for text, one for pattern. If characters match, move both forward. If a mismatch occurs, use LPS to avoid unnecessary comparisons."

// Hint 2
// When the pattern completely matches, store its starting index in a result list.




//Brute

class Solution {
    // Compute the Longest prefix suffix array for the combined string
    computeLPS(s) {
        const n = s.length; // size of string

        // To store the longest prefix suffix
        const LPS = new Array(n).fill(0);

        // Iterate on the string
        for (let i = 1; i < n; i++) {

            // For all possible lengths
            for (let len = 1; len < i; len++) {
                if (s.substring(0, len) === s.substring(i - len + 1, i + 1)) {
                    LPS[i] = len;
                }
            }
        }

        return LPS; // Return the computed LPS array
    }

    // Function to find all indices of pattern in text
    search(pattern, text) {
        const s = pattern + '$' + text; // Combined string

        // Function call to find the LPS array for the combined string
        const LPS = this.computeLPS(s);

        // Length of pattern and text
        const n = text.length, m = pattern.length;

        // To store the result
        const ans = [];

        // Iterate on the combined string after the delimiter
        for (let i = m + 1; i < s.length; i++) {
            if (LPS[i] === m) {
                ans.push(i - 2 * m);
            }
        }

        return ans;
    }
}

// Main code
const text = "xyzabxyzabxyz";
const pattern = "xyz";

// Creating an instance of the solution class
const sol = new Solution();

// Function call to find all indices of pattern in text
const ans = sol.search(pattern, text);

console.log(ans.join(" "));


// Complexity Analysis:
// Time Complexity: O(N3), where N is the length of the combined string
// Computing the LPS array takes O(N3) time and finding the matches requires iterating on the LPS taking O(N) time.

// Space Complexity: O(N), to store the LPS array.




//Optimall

https://static.takeuforward.org/premium/Strings%20(Advanced%20Algo)/Advanced%20Problems%20(Less%20asked)/KMP%20Algorithm%20or%20LPS%20array/Image_1-ProAIaZy

https://static.takeuforward.org/premium/Strings%20(Advanced%20Algo)/Advanced%20Problems%20(Less%20asked)/KMP%20Algorithm%20or%20LPS%20array/Image_2-vBmHc8I0

class Solution {
    // Compute the Longest prefix suffix array for the combined string
    computeLPS(s) {
        let n = s.length; // size of string

        // To store the longest prefix suffix
        let LPS = new Array(n).fill(0);

        let i = 1, j = 0;

        // Iterate on the string
        while (i < n) {
            // If the character matches
            if (s[i] === s[j]) {
                LPS[i] = j + 1;
                i++;
                j++;
            }

            // Otherwise
            else {
                // Trace back j pointer till it does not match
                while (j > 0 && s[i] !== s[j]) {
                    j = LPS[j - 1];
                }

                // If a match is found
                if (s[i] === s[j]) {
                    LPS[i] = j + 1;
                    j++;
                }
                i += 1;
            }
        }

        return LPS; // Return the computed LPS array
    }

    // Function to find all indices of pattern in text
    search(pattern, text) {
        let s = pattern + '$' + text; // Combined string

        // Function call to find the LPS array for the combined string
        let LPS = this.computeLPS(s);

        // Length of pattern and text
        let n = text.length, m = pattern.length;

        // To store the result
        let ans = [];

        // Iterate on the combined string after the delimiter
        for (let i = m + 1; i < s.length; i++) {
            if (LPS[i] === m) ans.push(i - 2 * m);
        }

        return ans;
    }
}

// Main Execution
let text = "xyzabxyzabxyz";
let pattern = "xyz";

// Creating an instance of the solution class
let sol = new Solution();

// Function call to find all indices of pattern in text
let ans = sol.search(pattern, text);

console.log(...ans);



// Complexity Analysis:
// Time Complexity: O(N), where N is the length of the combined string
// Computing the LPS array takes O(N) time:

// The function iterates over the string (s) using i, which goes from 1 to N.
// Inside the loop:
// If s[i] == s[j], both i and j are incremented → Constant time operation.
// If s[i] != s[j], j is backtracked using LPS[j-1] inside a while loop.

// Note that the total number of backtracking steps (decrementing j via LPS[j-1]) across all iterations is at most n because:
// Each decrement follows a previous increment of j, meaning j moves forward and backward at most n times.
// This ensures that the while loop runs in amortized O(1) time per character.

// Finding the matches requires iterating on the LPS taking O(N) time. Thus, the overall time complexity is O(N).

// Space Complexity: O(N), to store the LPS array.



