// GCD of Two Numbers
// 100
// Easy
// Companies
// You are given two integers n1 and n2. You need find the Greatest Common Divisor (GCD) of the two given numbers. Return the GCD of the two numbers.



// The Greatest Common Divisor (GCD) of two integers is the largest positive integer that divides both of the integers.


// Examples:
// Input: n1 = 4, n2 = 6

// Output: 2

// Explanation: Divisors of n1 = 1, 2, 4, Divisors of n2 = 1, 2, 3, 6

// Greatest Common divisor = 2.

// Input: n1 = 9, n2 = 8

// Output: 1

// Explanation: Divisors of n1 = 1, 3, 9 Divisors of n2 = 1, 2, 4, 8.

// Greatest Common divisor = 1.
class Solution {
    /* Function to find the
    GCD of two numbers */
    GCD(n1, n2) {
        
        // Variable to store the gcd
        let gcd = 1;
        
        // Iterate from 1 to min(n1, n2)
        for (let i = 1; i <= Math.min(n1, n2); i++) {
            
            /* Check if i is a common
            divisor of both n1 and n2 */
            if (n1 % i === 0 && n2 % i === 0) {
                
                // Update gcd
                gcd = i;
            }
        }
        
        // Return stored GCD.
        return gcd;
    }
}

// Input numbers
let n1 = 4;
let n2 = 6;

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to find the
gcd of two numbers */
let ans = sol.GCD(n1, n2);

console.log(`GCD of ${n1} and ${n2} is: ${ans}`);
