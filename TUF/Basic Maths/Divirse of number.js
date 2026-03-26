// Divisors of a Number
// 100
// Easy
// Companies
// You are given an integer n. You need to find all the divisors of n. Return all the divisors of n as an array or list in a sorted order.



// A number which completely divides another number is called it's divisor.


// Examples:
// Input: n = 6

// Output = [1, 2, 3, 6]

// Explanation: The divisors of 6 are 1, 2, 3, 6.

// Input: n = 8

// Output: [1, 2, 4, 8]

// Explanation: The divisors of 8 are 1, 2, 4, 8.

// Input: n = 7

// Output:
// [1, 7]
class Solution {
    /* Function to find all 
    divisors of n */
    divisors(n) {
        
        // To store the divisors
        let ans = [];
        
        // Iterate from 1 to n
        for (let i = 1; i <= n; i++) {
            
            // If a divisor is found
            if (n % i === 0) {
                // Add it to the answer
                ans.push(i);
            }
        }
        
        // Return the result
        return ans;
    }
}

// Input number
let n = 6;

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to find 
all divisors of n */
let ans = sol.divisors(n);

console.log(`The divisors of ${n} are: `, ans.join(" "));
