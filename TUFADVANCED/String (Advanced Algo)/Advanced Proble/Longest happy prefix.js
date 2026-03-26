// Longest happy prefix
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s, return the longest happy prefix of s. A happy prefix is a string that is both a proper prefix and a proper suffix.



// If no such prefix exists, return an empty string "".


// Examples:
// Input: s = "ababab"



// Output: "abab"



// Explanation: "abab" is the longest prefix which is also suffix. They can overlap in the original string.

// Input: s = "aaaa"



// Output: "aaa"



// Explanation: "aaa" is the longest prefix which is also a suffix in the string "aaaa".

// Input: s = "abc"

// Output:
// ''
// 'a'
// 'b'
// 'c'

// Submit
// Constraints:
// 1 <= s.length <= 104

// Hint 1
// "Compute the LPS Array: The LPS array for s stores the length of the longest prefix that is also a suffix for each prefix of s. The last value in LPS gives the length of the longest happy prefix."

// Hint 2
// Extract the happy prefix: If lps[-1] > 0, return s[:lps[-1]]. Otherwise, return """".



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
                i++; j++;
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

    /* Function to find the longest happy
    prefix of the given string */
    lps(s) {
        let LPS = this.computeLPS(s);

        return s.substring(0, LPS[s.length - 1]);
    }
}

// Test case
let s = "ababab";

// Creating an instance of the solution class
let sol = new Solution();

/*
Function call to find the longest
happy prefix of the given string
*/
let ans = sol.lps(s);

console.log("The longest happy prefix of the given string is:", ans);


// Complexity Analysis
// Time Complexity: O(N), where N is the length of given string.
// Building the LPS array takes O(N) time. Extracting the substring also takes O(k) time, where k is the length of the longest happy prefix (and k ≤ n), so it's O(N) in the worst case. Thus, the overall time complexity is O(N) + O(N) which is O(N).

// Space Complexity: O(N), because an additional array LPS of size n is used to store the prefix-suffix lengths.