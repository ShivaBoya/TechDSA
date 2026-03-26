// Valid Paranthesis Checker
// 100
// Hard
// Companies
// Hint
// IFQ
// Find the validity of an input string s that only contains the letters '(', ')' and '*'.



// A string entered is legitimate if

// Any left parenthesis '(' must have a corresponding right parenthesis ')'.
// Any right parenthesis ')' must have a corresponding left parenthesis '('.
// Left parenthesis '(' must go before the corresponding right parenthesis ')'.
// '*' could be treated as a single right parenthesis ')' or a single left parenthesis '(' or an empty string "".

// Examples:
// Input : s = (*))

// Output : true

// Explanation : The * can be replaced by an opening '(' bracket. The string after replacing the * mark is "(())" and is a valid string.

// Input : s = *(()

// Output : false

// Explanation : The * replaced with any bracket does not form a valid string.

// Input : s = (**()))

// Output:
// true
// false

// Submit
// Constraints:
// 1 <= s.length <= 104
// s consist of only '(', ')', '*'.

// Hint 1
// Use two counters, low and high. low represents the minimum number of unmatched left parentheses. high represents the maximum possible unmatched left parentheses.

// Hint 2
// Ensure that low never drops below 0 during traversal, as that would mean unmatched ) exists. At the end of traversal, check if low == 0, meaning all parentheses can be matched.



//Brute


class Solution {

    /* Helper function to recursively check 
    if the string is valid or not */
    checkValid(ind, count, s, dp) {
        // Base case 
        if (count < 0) return false;
        // Base case
        if (ind == s.length) {
            return (count == 0);
        }

        // If already computed, return the value directly
        if (dp[ind][count] !== -1) return dp[ind][count];

        let ans = false;

        // If the current index has '('
        if (s[ind] === '(')
            ans = this.checkValid(ind + 1, count + 1, s, dp);
        // If the current index has ')'
        else if (s[ind] === ')')
            ans = this.checkValid(ind + 1, count - 1, s, dp);
        
        // else if the current index has '*'
        else {
            for (let i = -1; i <= 1; i++) {
                ans = ans || this.checkValid(ind + 1, count + i, s, dp);
            }
        }

        // Store the value in DP and return the value
        dp[ind][count] = ans;
        return ans;
    }

    // Function to check if the given string is valid
    isValid(s) {
        let n = s.length;
        
        // DP table
        let dp = Array.from({ length: n }, () => Array(n).fill(-1));

        return this.checkValid(0, 0, s, dp);
    }
}

// Driver Code
const s = "(*))";

// Creating an instance of Solution class
const sol = new Solution();

// Function call to check if the string is valid
const ans = sol.isValid(s);

if (ans)
    console.log("The given string is valid.");
else
    console.log("The given string is not valid.");


//     Complexity Analysis
// Time Complexity O(3n) : This is because, in the worst case, the function makes three recursive calls for each step, leading to an exponential growth of the number of calls.

// Space Complexity O(n) :This is due to the space used by the recursion stack, which can go up to the depth of the input size n.


//Optimall


class Solution {
    isValid(s) {
        let minOpen = 0, maxOpen = 0;
        for (let c of s) {
            if (c === '(') {
                minOpen++; // Treat as opening
                maxOpen++; // Treat as opening
            } else if (c === ')') {
                minOpen--; // Treat as closing
                maxOpen--; // Treat as closing
            } else if (c === '*') {
                minOpen--; // Treat as closing
                maxOpen++; // Treat as opening
            }
            if (maxOpen < 0) return false; // More closing parentheses than opening
            if (minOpen < 0) minOpen = 0; // Reset minOpen if negative
        }
        return minOpen === 0; // Check if balanced
    }
}

// Main method for testing
const sol = new Solution();
const s = "(({}))";
console.log(sol.isValid(s) ? "true" : "false");


// Complexity Analysis
// Time Complexity O(N) : This is because the algorithm processes each element of the input exactly once, leading to a linear time complexity.

// Space Complexity O(1) : This is due to the use of a constant amount of extra space regardless of the input size, making the space complexity constant.