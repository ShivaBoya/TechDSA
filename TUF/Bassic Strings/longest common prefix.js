// Longest Common Prefix
// 100
// Easy
// Companies
// Write a function to find the longest common prefix string amongst an array of strings.

// If there is no common prefix, return an empty string "".


// Examples:
// Input : str = ["flowers" , "flow" , "fly", "flight" ]

// Output : "fl"

// Explanation : All strings given in array contains common prefix "fl".

// Input : str = ["dog" , "cat" , "animal", "monkey" ]

// Output : ""

// Explanation : There is no common prefix among the given strings in array.
class Solution {
    // Method to find the longest common prefix in an array of strings
    longestCommonPrefix(strs) {
        // Edge case: empty array
        if (strs.length === 0) return "";

        // Sort the array to get the lexicographically smallest and largest strings
        strs.sort();
        // First string (smallest in sorted order)
        const first = strs[0]; 
        // Last string (largest in sorted order)
        const last = strs[strs.length - 1]; 
        
        let commonPrefix = "";
        
        // Compare characters of the first and last strings
        for (let i = 0; i < Math.min(first.length, last.length); i++) {
            // If characters don't match, return the current prefix
            if (first[i] !== last[i]) {
                return commonPrefix;
            }
            // Append the matching character to the result
            commonPrefix += first[i];
        }
        
        // Return the longest common prefix found
        return commonPrefix;
    }
}

// Test the longestCommonPrefix method
const solution = new Solution();
const inputStrs = ["flower", "flow", "flight"];
const result = solution.longestCommonPrefix(inputStrs);
console.log("Longest Common Prefix:", result); // Output: "fl"
