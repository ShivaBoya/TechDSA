// Check for Perfect Number
// 100
// Easy
// Companies
// You are given an integer n. You need to check if the number is a perfect number or not. Return true if it is a perfect number, otherwise, return false.



// A perfect number is a number whose proper divisors add up to the number itself.


// Examples:
// Input: n = 6

// Output: true

// Explanation: Proper divisors of 6 are 1, 2, 3.

// 1 + 2 + 3 = 6.

// Input: n = 4

// Output: false

// Explanation: Proper divisors of 4 are 1, 2.

// 1 + 2 = 3.
class Solution {
    /* Function to find whether the
    number is perfect or not */
    isPerfect(n) {
        
        /* Variable to store the sum
        of all proper divisors */
        let sum = 0;
        
        // Loop from 1 to n
        for (let i = 1; i < n; ++i) {
            
            // Check if i is a proper divisor
            if (n % i === 0) {
                // Update sum
                sum = sum + i;
            }
        }
        
        // Compare sum and n
        return sum === n;
    }
}

// Input number
let n = 6;

// Creating an instance of Solution class
let sol = new Solution();

// Function call to find whether the given number is perfect or not
let ans = sol.isPerfect(n);

if (ans) {
    console.log(`${n} is a perfect number.`);
} else {
    console.log(`${n} is not a perfect number.`);
}
