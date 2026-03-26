// Count all Digits of a Number
// 100
// Easy
// Companies
// You are given an integer n. You need to return the number of digits in the number.



// The number will have no leading zeroes, except when the number is 0 itself.


// Examples:
// Input: n = 4

// Output: 1

// Explanation: There is only 1 digit in 4.

// Input: n = 14

// Output: 2

// Explanation: There are 2 digits in 14.
class Solution {
    // Function to count all digits in n
    countDigit(n) {
        // Edge case
        if (n === 0) return 1;

        // Set counter to 0
        let cnt = 0;

        // Iterate until n is greater than zero
        while (n > 0) {
            // Increment count of digits
            cnt = cnt + 1;
            n = Math.floor(n / 10);
        }

        return cnt;
    }
}

// Input number
let n = 6678;

/* Creating an instance of
Solution class */
let sol = new Solution();

// Function call to get count of digits in n
let ans = sol.countDigit(n);
console.log("The count of digits in the given number is: " + ans);
