// Prime factorisation of a Number
// 100
// Hard
// Companies
// Hint
// IFQ
// You are given an integer array queries of length n.

// Return the prime factorization of each number in array queries in sorted order.


// Examples:
// Input : queries = [2, 3, 4, 5, 6]

// Output : [ [2], [3], [2, 2], [5], [2, 3] ]

// Explanation : The values 2, 3, 5 are itself prime numbers.

// The prime factorization of 4 will be --> 2 * 2.

// The prime factorization of 6 will be --> 2 * 3.

// Input : queries = [7, 12, 18]

// Output : [ [7], [2, 2, 3], [2, 3, 3] ]

// Explanation : The value 7 itself is a prime number.

// The prime factorization of 12 will be --> 2 * 2 * 3.

// The prime factorization of 18 will be --> 2 * 3 * 3.

// Input : queries = [15, 20]

// Output:
// [ [2, 3, 5], [2, 2, 5] ]
// [ [3, 5], [2, 2, 5] ]
// [ [3, 5], [2, 3, 5] ]
// [ [2, 5], [3, 5] ]

// Submit
// Constraints:
// 1 <= n <= 105
// 2 <= queries[i] <= 2*105

// Similar Problems

// Hint 1
// A brute-force approach iterates through each number in queries and finds prime factors by checking divisibility from 2 to sqrt(num). This runs in O(n√m) (where m is the largest number in queries), which is inefficient for large numbers.

// Hint 2
// "A better approach is the Modified Sieve of Eratosthenes, which: Precomputes the smallest prime factor (SPF) for all numbers up to the max(queries). Uses SPF to quickly factorize numbers in O(log m) time per number instead of checking divisibility repeatedly."





//Brite

https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/1.png-N_AOfBHk
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/2.png-6be3oJKe
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/3.png-E4RG1qqB
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/4.png-0NBNoGcH
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/5.png-RhQfG9gn


class Solution {
    // Helper function to find the prime factorization of a number
    primeFact(n) {
        // To store the result
        let ans = [];
        
        // Keep dividing the number with 2 till it is possible
        while (n % 2 === 0) {
            // Add 2 to result
            ans.push(2);
            
            // Update the number
            n = Math.floor(n / 2);
        }
        
        /* Start iterating from 3 skipping one 
        number (because n is now odd) */
        for (let i = 3; i <= Math.sqrt(n); i += 2) {
            // While i divides n
            while (n % i === 0) {
                // Store the number
                ans.push(i);
                
                // Update the number
                n = Math.floor(n / i);
            }
        }
        
        // Edge case
        if (n > 2) ans.push(n);
        
        // Return the result
        return ans;
    }
    
    /* Function to get the prime 
    factorization of all the number */
    primeFactors(queries) {
        // To store the answer
        let ans = [];
        
        // Iterate on each number in query
        for (let i = 0; i < queries.length; i++) {
            /* Function call to get the prime 
            factorization of current number */
            ans.push(this.primeFact(queries[i]));
        }
        
        // Return the answer
        return ans;
    }
}

// Main code
const queries = [2, 3, 4, 5, 6];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to get all primes till N
const ans = sol.primeFactors(queries);

console.log("The prime factorization of all the numbers is: ");
for (let i = 0; i < ans.length; i++) {
    console.log(`For ${queries[i]}: `, ans[i].join(" "));
}


// Complexity Analysis:
// Time Complexity: O(N x num1/2) (where N represents the number of queries and num represents the average of all the numbers in queries)
// The PrimeFact(num) function has the time complexity of O(num1/2):

// The function divides the number by 2 until it is no longer divisible by 2. This loop runs at most log2num times.
// The function then iterates over all odd numbers from 3 to sqrt(num), and for each odd number i, it keeps dividing num by i until num is no longer divisible by i. The number of iterations here depends on the number of prime factors of num.
// In the worst case, the sum of the number of times each prime factor divides num is log2(num)
// (since 2 x 3 x 5 x 7 x ... up to (num)1/2 covers all prime numbers).
// Therefore, the time complexity of the primeFact(num) function is O(num1/2).

// The PrimeFactorials(N) function has the time complexity of O(N x num1/2) because for all N numbers, PrimeFact(num) is called.
// Space Complexity: O(N x log2(num))
// Using a list to store the prime factorization of a number takes up O(log2(num)) space. Thus, for N numbers, the total space requirement is O(N x log2(num)).







//Optimall

https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/1.png-bJxKTGna
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/2.png-GwqjIT7I
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/3.png-n7QGUnPp
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/4.png-t4vfu5lw
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/5.png-iJStFfM8
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Prime%20factorisation%20of%20a%20Number/6.png-_3GkR2WN




const MAX_N = 100000;

/* To store the smallest prime factors for 
 all number with all nodes initially 
 having smallest prime factor as 1 */
const SPF = new Array(MAX_N + 1).fill(1);

class Solution {
    constructor() {
        this.sieve();
    }

    /* Function to precompute smallest prime 
     factor using sieve of eratosthenes */
    sieve() {
        // Iterate on all the number
        for (let i = 2; i <= MAX_N; i++) {
            // If the number is a prime number 
            if (SPF[i] === 1) {
                
                /* Mark all its multiples who have not 
                 received their smallest prime factor yet */
                for (let j = i; j <= MAX_N; j += i) {
                    
                    // If smallest prime factor not received yet
                    if (SPF[j] === 1) {
                        /* Store i as the smallest prime 
                        factor for its multiple */
                        SPF[j] = i;
                    }
                }
            }
        }
    }

    /* Helper function to find the prime 
     factorization of a number */
    primeFact(n) {
        // To store the result
        const ans = [];
        
        // Until the number is not reduced to 1
        while (n !== 1) {
            // Add the smallest prime factor to the list
            ans.push(SPF[n]);
            // Update the number
            n = n / SPF[n];
        }
        
        // Return the result
        return ans;
    }

    /* Function to get the prime 
     factorization of all the number */
    primeFactors(queries) {
        // To store the answer
        const ans = [];
        
        // Iterate on each number in query
        for (let i = 0; i < queries.length; i++) {
            
            /* Function call to get the prime 
             factorization of current number */
            ans.push(this.primeFact(queries[i]));
        }
        
        // Return the answer
        return ans;
    }
}

const queries = [2, 3, 4, 5, 6];

/* Creating an instance of 
 Solution class */
const sol = new Solution();

// Function call to get all primes till N
const ans = sol.primeFactors(queries);

console.log("The prime factorization of all the numbers is: ");
for (let i = 0; i < ans.length; i++) {
    console.log(`For ${queries[i]}: ${ans[i].join(" ")}`);
}



// Complexity Analysis:
// Time Complexity: O(max_N x log(log(max_N))) + O(N x log(num)) (where N represent the number of queries, num represents the average number in the queries and max_N = 105)

// The Sieve of Eratosthenes takes O(max_N x log(log(max_N))) to pre compute the smallest prime factor for all numbers till max_N.
// In the worst case, finding the prime factors of a number num takes O(log(num)) time since the number is divided by its smallest prime factor until it becomes 1. For N queries, the total time taken will be O(N x log(num)).
// Space Complexity: O(max_N) + O(N x log(num))
// The SPF array takes O(max_N) space and the space taken by list to store the result is O(N x log(num)).