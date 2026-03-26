// Count of Prime Numbers till N
// 100
// Easy
// Companies
// You are given an integer n. You need to find out the number of prime numbers in the range [1, n] (inclusive). Return the number of prime numbers in the range.



// A prime number is a number which has no divisors except, 1 and itself.


// Examples:
// Input: n = 6

// Output: 3

// Explanation: Prime numbers in the range [1, 6] are 2, 3, 5.

// Input: n = 10

// Output: 4

// Explanation: Prime numbers in the range [1, 10] are 2, 3, 5, 7.

class Solution {
    // Function to find whether the
    // number is prime or not
    isPrime(n) {
        
        // Variable to store the 
        // count of divisors of n
        let count = 0;
        
        // Loop from 1 to n
        for (let i = 1; i <= n; ++i) {
            
            // Check if i is a divisor
            if (n % i === 0) {
                // Increment count
                count = count + 1;
            }
        }
        
        // If count is 2, n is prime
        if (count === 2) return true;
        // Else not prime
        return false;
    }
    
    // Function to find count
    // of primes till n
    primeUptoN(n) {
        
        // Variable to store count
        let count = 0;
        
        // Iterate from 1 to n
        for (let i = 2; i <= n; i++) {
            
            // Check if i is prime
            if (this.isPrime(i)) count++;
        }
        
        // Return the count
        return count;
    }
}

// Input number
let n = 6;

// Creating an instance of Solution class
let sol = new Solution();

// Function call to get count of all primes till n
let ans = sol.primeUptoN(n);

console.log("The count of primes till " + n + " is: " + ans);
