// Rotate String
// 100
// Easy
// Companies
// Given two strings s and goal, return true if and only if s can become goal after some number of shifts on s.

// A shift on s consists of moving the leftmost character of s to the rightmost position.

// For example, if s = "abcde", then it will be "bcdea" after one shift.


// Examples:
// Input : s = "abcde" , goal = "cdeab"

// Output : true

// Explanation : After performing 2 shifts we can achieve the goal string from string s.

// After first shift the string s is => bcdea

// After second shift the string s is => cdeab.

// Input : s = "abcde" , goal = "adeac"

// Output : false

// Explanation : Any number of shift operations cannot convert string s to string goal.


// Input : s = "ab
class Solution {
    // Brute force approach to check if goal is a rotation of s
    rotateString(s, goal) {
        if (s.length !== goal.length) {
        // Strings must be same length to be rotations of each other
            return false;  
        }
        // Try all possible rotations of s
        for (let i = 0; i < s.length; i++) {
            let rotated = s.substring(i) + s.substring(0, i);  
            if (rotated === goal) {
                return true;  // Return true if a match is found
            }
        }
        return false;  
    }
}

// Test cases
const sol = new Solution();
console.log(sol.rotateString("abcde", "cdeab"));  
console.log(sol.rotateString("abcde", "abced")); 
