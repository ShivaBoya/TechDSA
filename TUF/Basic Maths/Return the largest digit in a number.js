// Return the Largest Digit in a Number
// 100
// Easy
// Companies
// You are given an integer n. Return the largest digit present in the number.


// Examples:
// Input: n = 25

// Output: 5

// Explanation: The largest digit in 25 is 5.

// Input: n = 99

// Output: 9

// Explanation: The largest digit in 99 is 9.
class Solution {
    /* Function to find the largest
    digit in a given number */
    largestDigit(n) {
        // Variable to store the largest digit
        let largestDigit = 0;

        /* Keep on iterating while there
        are digits left to extract */
        while (n > 0) {
            let lastDigit = n % 10;

            /* If the current digit is greater than 
            largest digit, update largest digit */
            if (lastDigit > largestDigit) {
                largestDigit = lastDigit;
            }

            n = Math.floor(n / 10);
        }

        // Return the largest digit
        return largestDigit;
    }
}

const n = 348;

/* Creating an instance of 
Solution class */
const sol = new Solution();

// Function call to find the largest digit in n
const ans = sol.largestDigit(n);

console.log("The largest digit in the number is:", ans);
