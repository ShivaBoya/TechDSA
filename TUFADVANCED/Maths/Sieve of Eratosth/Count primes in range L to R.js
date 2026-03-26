// Count primes in range L to R
// 100
// Hard
// Companies
// Hint
// IFQ
// You are given an 2D array queries of dimension n*2.

// The queries[i] represents a range from queries[i][0] to queries[i][1] (include the end points).

// Return the count of prime numbers present in between each range in queries array.


// Examples:
// Input : queries = [ [2, 5], [4, 7] ]

// Output : [3, 2]

// Explanation : The range 2 to 5 contains three prime numbers 2, 3, 5.

// The range 4 to 7 contains two prime numbers 5, 7.

// Input : queries = [ [1, 7], [3, 7] ]

// Output : [4, 3]

// Explanation : The range 1 to 7 contains four prime numbers 2, 3, 5, 7.

// The range 3 to 7 contains three prime numbers 3, 5, 7.

// Input : queries = [ [1, 10], [10, 20] ]

// Output:
// [5, 5]
// [4, 4]
// [6, 6]
// [7, 7]

// Submit
// Constraints:
// 1 <= n <= 105
// 1 <= queries[i][0] <= queries[i][1] <= 105

// Similar Problems

// Hint 1
// A brute-force approach would check each number in the range [L, R] for primality using trial division, resulting in O(n√m) complexity (where m is the largest number in queries). This is inefficient for large R.

// Hint 2
// "A better approach is the Prefix Sum of Primes using the Sieve of Eratosthenes: Precompute all primes up to max(R) using the Sieve of Eratosthenes (O(m log log m)). Build a prefix sum array where prime_count[i] stores the count of primes from 1 to i (O(m))."



//Brute


class Solution {
    primesInRange(queries) {
        // Array to store the results of each query
        let result = []; 

        for (let [l, r] of queries) {
            // Counter for the number of prime numbers
            let count = 0; 

            for (let j = l; j <= r; j++) {
                // Check if the number is prime
                if (this.isPrime(j)) 
                    count++;
            }
            // Store the result for the current query
            result.push(count); 
        }

        return result;
    }

    isPrime(n) {
        if (n <= 1) return false;
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) return false;
        }
        return true;
    }
}

// Main method for testing
const solution = new Solution();
const queries = [[3, 10], [8, 20], [1, 5]];
const result = solution.primesInRange(queries);

for (const count of result) {
    console.log(count); 
}




// Complexity Analysis
// Time Complexity The naive approach described above checks each number in the range [L, R] for primality in each query. The primality check itself has a complexity of O(√n), where n is the number being checked. Thus, for each query, the time complexity is O((R-L+1)√R). Given Q queries, the overall time complexity becomes O(Q * (R-L+1) * √R). This is inefficient for large values of Q and R.

// Space Complexity:O(1) since it uses a constant amount of additional space regardless of the input size.







//optimall

https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Count%20primes%20in%20range%20L%20to%20R/1.png-NciSBfDt
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Count%20primes%20in%20range%20L%20to%20R/2.png-qP8-fgH3
https://static.takeuforward.org/premium/Maths/Sieve%20of%20Eratosthenes/Count%20primes%20in%20range%20L%20to%20R/3.png-xfgDZj7w


class Solution {
    primesInRange(queries) {
        if (!queries || queries.length === 0) {
            return [];
        }

        // Find the maximum value in the queries 
        // to determine the sieve range
        let maxVal = 0;
        for (let query of queries) {
            maxVal = Math.max(maxVal, query[1]);
        }

        // Step 1: Use the Sieve of Eratosthenes 
        // to find all primes up to maxVal
        let isPrime = Array(maxVal + 1).fill(true);
        // 0 and 1 are not primes
        isPrime[0] = isPrime[1] = false;  

        for (let p = 2; p * p <= maxVal; p++) {
            if (isPrime[p]) {
                for (let i = p * p; i <= maxVal; i += p) {
                    isPrime[i] = false;
                }
            }
        }

        // Step 2: Create a prefix sum array 
        // to count primes up to each number
        let primeCount = Array(maxVal + 1).fill(0);
        for (let i = 1; i <= maxVal; i++) {
            primeCount[i] = primeCount[i - 1];
            if (isPrime[i]) {
                primeCount[i]++;
            }
        }

        // Step 3: Process each query to find 
        // the number of primes in the given range
        let result = [];
        for (let query of queries) {
            let [start, end] = query;
            if (start === 0) {
                result.push(primeCount[end]);
            } else {
                result.push(primeCount[end] - primeCount[start - 1]);
            }
        }

        return result;
    }
}

// Example usage:
let queries = [[2, 5], [4, 7]];
let solution = new Solution();
console.log(solution.primesInRange(queries));  // Output: [3, 2]

queries = [[1, 7], [3, 7]];
console.log(solution.primesInRange(queries));  // Output: [4, 3]





// Complexity Analysis
// Time Complexity: O(N log (log N)) for the Sieve of Eratosthenes, where n is the maximum value in the queries. The prefix sum computation takes O(n), and each query is processed in O(1) time. Thus, the overall time complexity is dominated by the sieve, resulting inO(N log (log N)).

// Space Complexity: O(N) for storing the prime status array and the prefix sum array, where n is the maximum value in the queries. The space complexity is primarily due to the storage of these arrays, with each requiring space proportional to the maximum value.