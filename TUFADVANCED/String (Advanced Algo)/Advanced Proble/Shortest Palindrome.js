// Shortest Palindrome
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s convert it into a palindrome by adding characters to the beginning of it. Return the shortest palindrome you can create by performing this transformation.


// Examples:
// Input: s = "aacecaaa"

// Output: aaacecaaa

// Explanation: Adding "a" to the front of "aacecaaa" makes it a palindrome: "aaacecaaa".

// Input: s = "race"

// Output: ecarace

// Explanation: By adding "eca" in front of "race", the shortest palindrome "ecarace" is formed.

// Input: s = "abcd"

// Output:
// dabcbad
// dcacd
// dcbaabcd
// dcbabcd

// Submit
// Constraints:
// 1 <= s.length <= 104

// Hint 1
// "The $ separator prevents false matches across original and reversed portions. Compute the LPS (Longest Prefix Suffix) array for this new concatenated string. The LPS value at the last index gives the longest palindromic prefix of s."

// Hint 2
// "Take the remaining suffix (i.e., rev_s[:suffix_length]). Append it in front of s to form the shortest palindrome."


class Solution {
    // Compute the Longest prefix suffix array for the combined string
    computeLPS(s) {
        let n = s.length; // size of string
        
        // To store the longest prefix suffix
        let LPS = new Array(n).fill(0);
        
        let i = 1, j = 0;
        
        // Iterate on the string
        while(i < n) {
            // If the character matches
            if(s[i] === s[j]) {
                LPS[i] = j + 1;
                i++;
                j++;
            }
            
            // Otherwise
            else {
                // Trace back j pointer till it does not match
                while(j > 0 && s[i] !== s[j]) {
                    j = LPS[j - 1];
                }
                
                // If a match is found
                if(s[i] === s[j]) {
                    LPS[i] = j + 1;
                    j++;
                }
                i += 1;
            }
        }
        
        return LPS; // Return the computed LPS array
    }
    
    /* Function to find the shortest palindrome by inserting
    characters at the beginning of given string */
    shortestPalindrome(s) {
        
        // To store the reverse string
        let revs = s.split('').reverse().join('');
        
        // Forming the combined string
        let str = s + '$' + revs;
        
        // Computing the LPS array
        let lps = this.computeLPS(str);
        
        // Calculating the answer
        let ans = s.length - lps[lps.length - 1];
        
        /* Finding the smallest string to be
        added in front of the given string */
        let to_add = revs.substring(0, ans);
        
        // Return the result
        return to_add + s;
    }
}

// Main function
(function() {
    let s = "aacecaaa";
    
    // Creating an instance of the solution class
    let sol = new Solution();
    
    // Function call to find all indices of pattern in text
    let ans = sol.shortestPalindrome(s);
    
    console.log(ans);
})();



// Complexity Analysis
// Time Complexity: O(N), as all operations are linear with respect to the input string.

// Space Complexity: O(N), to store the reverse string, the combined string, and the LPS array.