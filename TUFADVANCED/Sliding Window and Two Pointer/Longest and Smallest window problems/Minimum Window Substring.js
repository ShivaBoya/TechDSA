// Minimum Window Substring
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings s and t. Find the smallest window substring of s that includes all characters in t (including duplicates) , in the window. Return the empty string "" if no such substring exists.


// Examples:
// Input : s = "ADOBECODEBANC" , t = "ABC"

// Output : "BANC"

// Explanation : The minimum window substring of string s that contains the string t is "BANC".

// Input : s = "a" , t = "a"

// Output : "a"

// Explanation : The complete string is the minimum window

// Input : s = "aAbBDdcC" , t = "Bc"

// Output:
// 'BDdc'
// 'bBDdc'
// 'BDdcC'
// 'Ddc'

// Submit
// Constraints:
// 1 <= n , m <= 105
// n = s.length
// m = t.length
// string s and t consist of uppercase and lowercase letters.

// Similar Problems

// Hint 1
// Use a sliding window with two pointers (left and right) to find the smallest substring in s that contains all characters in t.

// Hint 2
// Create a frequency map for characters in t. Use another map to track the characters in the current window of s




//Brute
class Solution {
    /*Function to find the minimum length substring
    in string s that contains all characters from string t.*/
    minWindow(s, t) {
        
        /* Variable to store the minimum
        length of substring found*/
        let minLen = Infinity;
        
        /* Variable to store the starting index
        of the minimum length substring*/
        let sIndex = -1;
        
        /* Array to count frequencies
        of characters in string t*/
        let hash = new Array(256).fill(0);
        for (let c of t) {
            hash[c.charCodeAt(0)]++;
        }
        
        /* Initialize count to track the number of
        characters from t found in current window of s*/
        let count = 0;
        
        // Iterate through string s
        for (let i = 0; i < s.length; ++i) {
            // Reset array for counting current window
            let currentHash = hash.slice();
            
            count = 0;
            
            // Iterate through current window 
            for (let j = i; j < s.length; ++j) {
                if (currentHash[s.charCodeAt(j)] > 0) {
                    count++;
                }
                currentHash[s.charCodeAt(j)]--;
                
                /* If all characters from t 
                are found in current window*/
                if (count === t.length) {
                    
                    /* Update minLen and sIndex
                    if current window is smaller*/
                    if (j - i + 1 < minLen) {
                        minLen = j - i + 1;
                        sIndex = i;
                    }
                    break; 
                }
            }
        }
        
        // Return the minimum length substring from s
        return (sIndex === -1) ? "" : s.substring(sIndex, sIndex + minLen);
    }
}

let s = "ddaaabbca";
let t = "abc";

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.minWindow(s, t);

// Print the result
console.log(`Minimum length substring containing all characters from "${t}" is: ${ans}`);


// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the string. The outer loop runs for N time and for each character the inner loop also runs for N times.

// Space Complexity: O(256) . Hash array to store frequency of all the characters.



///Optimal

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/1.png-yJoCd6Z2
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/2.png-JrTJzbXi
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/3.png-2J7UmTNk
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/4.png-tR-3yttU
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/5.png-VaA6fL4Z
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/6.png-4jSuCaAe
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/7.png-WI59V3WR
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/8.png--9uOC30Q
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/9.png-R5ti2cTB
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Minimum%20Window%20Substring/10.png-wBAWU1Kl


class Solution {
    /* Function to find the minimum length 
    substring in string s that contains
    all characters from string t. */
    minWindow(s, t) {
        
        /* Variable to store the minimum 
        length of substring found */
        let minLen = Infinity;
        
        /* Variable to store the starting index
        of the minimum length substring */
        let sIndex = -1;
        
        /* Array to count frequencies
        of characters in string t*/
        let hash = new Array(256).fill(0);
        
        // Count the frequencies of characters in t
        for (let c of t) {
            hash[c.charCodeAt(0)]++;
        }
            
        let count = 0;
        let l = 0, r = 0;
        
        // Iterate through current window 
        while (r < s.length) {
            // Include the current character in the window
            if (hash[s.charCodeAt(r)] > 0) {
                count++;
            }
            hash[s.charCodeAt(r)]--;
                
            /* If all characters from t 
            are found in current window */
            while (count === t.length) {
                    
                /* Update minLen and sIndex
                if current window is smaller */
                if (r - l + 1 < minLen) {
                    minLen = r - l + 1;
                    sIndex = l;
                }
                
                // Remove leftmost character from window
                hash[s.charCodeAt(l)]++;
                if (hash[s.charCodeAt(l)] > 0) {
                    count--;
                }
                l++;
            }
            r++;
        }
        
        // Return minimum length substring from s
        return (sIndex === -1) ? "" : s.substr(sIndex, minLen);
    }
}

// Test the Solution class
let s = "ddaaabbca";
let t = "abc";

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.minWindow(s, t);

// Print the result
console.log(`Minimum length substring containing all characters from "${t}" is: ${ans}`);


// Complexity Analysis: 
// Time Complexity:O(2N + M ), where N is the size of the string s and M is the size of the string t.

// Space Complexity: O(256) . Hash array to store frequency of all the characters.