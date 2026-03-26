// Minimum number of bracket reversals to make an expression balanced
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s consisting of only opening and closing brackets '(' and ')', find out the minimum number of reversals required to convert the string into a balanced expression.



// If it is not possible to make the brackets balanced, return -1. A reversal means changing '(' to ')' or vice-versa.


// Examples:
// Input: s = ")(())((("



// Output: 3



// Explanation: One way to balance is:

// "((())())". There is no balanced sequence

// that can be formed in lesser reversals.

// Input: s = "(()((()(())(("



// Output: -1



// Explanation: There's no way we can balance

// this sequence of braces.

// Input: s="((())())"

// Output:
// 1
// 2
// 4
// 0

// Submit
// Constraints:
// 1 <= s.length <= 104

// Hint 1
// "Traverse s, keeping track of opening and closing mismatches. If ( appears without a matching ), it becomes an opening mismatch. If ) appears without a matching (, it becomes a closing mismatch."

// Hint 2
// "If the total number of unmatched brackets is odd, return -1 (odd-length strings can never be balanced). Otherwise, compute the minimum flips"


class Solution {
    /* Function to find the minimum number of reversals required
    to convert the string into a balanced expression. */
    countRev(s) {
        let n = s.length; // Size of string
        
        /* If string is of odd length, it is not 
        possible to balance the paranthesis */
        if (n % 2 !== 0) return -1;
        
        // To store the count of opening and closing brackets
        let open = 0, close = 0;
        
        for (let i = 0; i < n; i++) {
            // Increment open count if opening bracket is found
            if (s[i] === '(') open++;
            
            // Else (closing bracket is found)
            else {
                /* If a opening bracket is there, a pair
                of balanced paranthesis is formed */
                if (open > 0) open--;
                
                // Otherwise the closing bracket remain unbalanced
                else close++;
            }
        }
        
        // Computing the result
        let ans = Math.floor(open / 2) + (open % 2) + Math.floor(close / 2) + (close % 2);
        
        return ans; // Return the result
    }
}

const s =  ")(())(((";

// Creating an instance of Solution class
const sol = new Solution(); 

/* Function call to find the minimum number of reversals 
required to convert the string into a balanced expression. */
const ans = sol.countRev(s);

// Output
console.log("The minimum number of reversals required are:", ans);




// Complexity Analysis:
// Time Complexity: O(n) (where n is the length of the input string)
// The input string is traversed once taking O(n) time.

// Space Complexity: O(1)
// Only a couple of variables are used taking constant space.