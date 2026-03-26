// Print all primes till N
// 100
// Hard
// Companies
// Hint
// IFQ
// You are given an integer n.

// Print all the prime numbers till n (including n).

// A prime number is a number that has only two divisor's 1 and the number itself.


// Examples:
// Input : n = 7

// Output : [2, 3, 5, 7]

// Explanation : The number 2 has only two divisors 1 and 2.

// The number 3 has only two divisors 1 and 3.

// The number 5 has only two divisors 1 and 5.

// The number 7 has only two divisors 1 and 7.

// Input : n = 2

// Output : [2]

// Explanation : There is only one number 2 that is a prime till 2.

// Input : n = 10

// Output:
// [1, 2, 3, 5, 7]
// [2, 4, 5, 7]
// [2, 3, 6, 7]
// [2, 3, 5, 7]

// Submit
// Constraints:
// 2 <= n <= 5*105

// Similar Problems

// Hint 1
// A brute-force approach would check each number from 2 to n and determine if it is prime by checking divisibility from 2 to sqrt(n). However, this results in O(n√n) complexity, which is inefficient for large n.

// Hint 2
// "A more efficient approach is the Sieve of Eratosthenes, which: Assumes all numbers are prime initially. Iteratively marks multiples of known primes as non-prime. Outputs the remaining numbers as prime."



//Brute


https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/1.png-XpSKsRyY
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/2.png-irbD2535
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/3.png-21bu7Syn

class Solution {
    /* Function to find whether the 
     number is prime or not */
    isPrime(n) {
        /* Variable to store the 
        count of divisors of n */
        let count = 0;
        
        // Loop from 1 to square root of n
        for (let i = 1; i <= Math.sqrt(n); ++i) {
            // Check if i is a divisor
            if (n % i === 0) {
                // Increment count
                count = count + 1;
                
                /* Check if counterpart divisor is 
                different from original divisor */
                if (n / i !== i) {
                    // Increment count
                    count = count + 1;
                }
            }
        }
        
        // If count is 2, n is prime
        return count === 2;
    }
    
    // Function to get all primes till N
    primeTillN(n) {
        
        // To store all the primes
        let primes = [];
        
        // Iterate from 1 to n
        for (let i = 2; i <= n; i++) {
            
            // Check if i is prime
            if (this.isPrime(i)){
                // If found prime, add it to the list
                primes.push(i);
            }
        }
        
        // Return the list
        return primes;
    }
}

const main = () => {
    let n = 7;
    
    /* Creating an instance of 
    Solution class */
    let sol = new Solution(); 
    
    // Function call to get all primes till N
    let ans = sol.primeTillN(n);
    
    console.log("All primes till N are: ");
    for (let i = 0; i < ans.length; i++) {
        process.stdout.write(ans[i] + " ");
    }
    console.log();
};

main();


// Complexity Analysis:
// Time Complexity: O(N3/2) Checking all numbers from 1 to N for prime and checking if a number is prime or not will take O(N1/2) TC.

// Space Complexity: O(N / logN) Using a list to store all the primes. In the worst case, the number of prime numbers less than or equal to N is approximately N / logN.




//Optimal

https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/1.png-JilyTPC3
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/2.png-vsXtW4XZ
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/3.png-vz4oAlkm
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/4.png-kfFgcDfx
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Print%20all%20primes%20till%20N/5.png-5hxF7ynV



class Solution {
    // Function to get all primes till N
    primeTillN(n) {
    
        /* To store whether a number is prime or not
        where all numbers are marked as prime initially */
        const isPrime = new Array(n + 1).fill(true);
        
        // To store the prime numbers till N
        const ans = [];
        
        // Traverse from number 2 till N
        for (let i = 2; i <= n; i++) {
    
            // If the number is prime
            if (isPrime[i]) {
                // Store the number in the result
                ans.push(i);
                
                // Mark all its multiples as not prime
                for (let val = i * i; val <= n; val += i) {
                    
                    // Marking multiples of i as not prime
                    isPrime[val] = false;
                }
            }
        }  
        // Return the result
        return ans;
    }
}

const sol = new Solution();

const n = 7;

// Function call to get all primes till N
const ans = sol.primeTillN(n);

console.log("All primes till N are: ");
for (let i = 0; i < ans.length; i++) {
    console.log(ans[i] + " ");
}


// Complexity Analysis:
// Time Complexity: O(N x log(logN)) The Sieve of Eratosthenes algorithm is used which takes O(N x log(logN)) time.

// Space Complexity: O(N) The Sieve of Eratosthenes algorithm uses a boolean array to mark the numbers as prime or not prime taking O(N) space.
