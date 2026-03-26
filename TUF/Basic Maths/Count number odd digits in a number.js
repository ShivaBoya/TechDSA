// Count number of odd digits in a number
// 100
// Easy
// Companies
// You are given an integer n. You need to return the number of odd digits present in the number.



// The number will have no leading zeroes, except when the number is 0 itself.


// Examples:
// Input: n = 5

// Output: 1

// Explanation: 5 is an odd digit.

// Input: n = 25

// Output: 1

// Explanation: The only odd digit in 25 is 5.

// Input: n = 15

// Output:
// 2
class Solution {
    /* Function to count number
    of odd digits in N */
    countOddDigit(n) {
        /* Counter to store the 
        number of odd digits */
        let oddDigits = 0;

        // Iterate till there are digits left
        while (n > 0) {
            // Extract last digit
            let lastDigit = n % 10;
            
            // Check if digit is odd
            if (lastDigit % 2 !== 0) {
                // Increment counter
                oddDigits = oddDigits + 1;
            }
            n = Math.floor(n / 10);
        }

        return oddDigits;
    }
}

// Input number
let n = 6678;

/* Creating an instance of 
Solution class */
let sol = new Solution();

// Function call to get count of odd digits in n
let ans = sol.countOddDigit(n);
console.log("The count of odd digits in the given number is: " + ans);
