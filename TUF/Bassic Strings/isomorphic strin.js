// Isomorphic String
// 100
// Easy
// Companies
// Given two strings s and t, determine if they are isomorphic. Two strings s and t are isomorphic if the characters in s can be replaced to get t.



// All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself.


// Examples:
// Input : s = "egg" , t = "add"

// Output : true

// Explanation : The 'e' in string s can be replaced with 'a' of string t.

// The 'g' in string s can be replaced with 'd' of t.

// Hence all characters in s can be replaced to get t.

// Input : s = "apple" , t = "bbnbm"

// Output : false

// Explanation : It can be proved that no solution exists for this example.

// All the "b"s in t have to take places of "a", "p", "l", which requires "p" to be mapped to "b", but that makes it impossible for "p" at index 2 (0-indexed) to become "n". Thus no solution exists.
class Solution {
    isomorphicString(s, t) {
        // Arrays to store the last seen positions of characters in s and t
        let m1 = Array(256).fill(0), m2 = Array(256).fill(0);
        
        // Length of the string
        let n = s.length;
        
        // Iterate through each character in the strings
        for (let i = 0; i < n; ++i) {
            // If the last seen positions of the current characters don't match, return false
            if (m1[s.charCodeAt(i)] !== m2[t.charCodeAt(i)]) return false;
            
            // Update the last seen positions
            m1[s.charCodeAt(i)] = i + 1;
            m2[t.charCodeAt(i)] = i + 1;
        }
        
        // If all characters match, return true
        return true;
    }
}

// Main method for testing
const solution = new Solution();
const s = "egg";
const t = "add";
if (solution.isomorphicString(s, t)) {
    console.log("Strings are isomorphic.");
} else {
    console.log("Strings are not isomorphic.");
}
