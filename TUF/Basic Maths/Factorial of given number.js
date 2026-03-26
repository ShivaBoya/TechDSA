// Factorial of a given number
// 100
// Easy
// Companies
// You are given an integer n. Return the value of n! or n factorial.



// Factorial of a number is the product of all positive integers less than or equal to that number.


// Examples:
// Input: n = 2

// Output: 2

// Explanation: 2! = 1 * 2 = 2.

// Input: n = 0

// Output: 1

// Explanation: 0! is defined as 1.

class Solution {
    
    /* Function to find the
    factorial of a number */
    factorial(n) {
        // Variable to store the factorial
        let fact = 1;

        // Iterate from 1 to n
        for (let i = 1; i <= n; i++) {
            // Multiply fact with current number
            fact = fact * i;
        }
        
        // Return the factorial stored
        return fact;
    }
}

// Input number
let n = 4;

// Creating an instance of Solution class
let sol = new Solution();

// Function call to find the factorial of n
let ans = sol.factorial(n);

console.log("The factorial of given number is: ", ans);
