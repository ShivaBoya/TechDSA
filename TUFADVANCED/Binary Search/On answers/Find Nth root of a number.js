// Find Nth root of a number
// 100
// Medium
// Companies
// Hint
// IFQ
// Given two numbers N and M, find the Nth root of M. The Nth root of a number M is defined as a number X such that when X is raised to the power of N, it equals M. If the Nth root is not an integer, return -1.


// Examples:
// Input: N = 3, M = 27

// Output: 3

// Explanation: The cube root of 27 is equal to 3.

// Input: N = 4, M = 69

// Output:-1

// Explanation: The 4th root of 69 does not exist. So, the answer is -1.

// Input: N = 4, M = 81

// Output:
// 3
// 4
// 9
// -1

// Submit
// Constraints:
//   1 <= N <= 30
//   1 <= M <= 109

// Similar Problems

// Hint 1
// The N-th root of M is a number X such that X^N=M. The goal is to find X, and if X is not an integer, return −1. This problem involves numerical precision and logical decision-making to determine if X is an integer.

// Hint 2
// "Use binary search to find X in the range [1,M]: Compute mid^N at each step."



//Linear Search

class Solution {
    /* Function to calculate power using
    exponentiation by squaring method */
    Pow(b, exp) {
        let ans = 1;
        let base = b;

        // Exponentiation by squaring method
        while (exp > 0) {
            if (exp % 2 === 1) {
                exp--;
                ans *= base;
            } else {
                exp /= 2;
                base *= base;
            }
        }
        return ans;
    }

    /* Function to find the nth 
    root of m using linear search */
    NthRoot(N, M) {
        // Linear search on the answer space
        for (let i = 1; i <= M; i++) {
            let val = this.Pow(i, N);

            /* Check if the computed
            value is equal to m */
            if (val === M) {
                // Return the root value
                return i;
            } else if (val > M) {
                break;
            }
        }
        // Return -1 if no root found
        return -1;
    }
}

let n = 3, m = 27;

// Create an object of the Solution class
let sol = new Solution();

let ans = sol.NthRoot(n, m);

// Print the result
console.log(`The answer is: ${ans}`);



//Binary Search
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20Nth%20root%20of%20a%20number/1.png-lmaXR4Zn
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20Nth%20root%20of%20a%20number/2.png-xEd0xCDv
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20Nth%20root%20of%20a%20number/3.png-Yp2D_rJc
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20Nth%20root%20of%20a%20number/4.png-iGihnQRH
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20Nth%20root%20of%20a%20number/5.png-MEppNhe8




class Solution {
    // Helper function to check mid^N compared to M
    helperFunc(mid, n, m) {
        let ans = 1, base = mid;

        while (n > 0) {
            if (n % 2 === 1) {
                ans *= base;
                if (ans > m) return 2;  // Early exit
                n--;
            } else {
                n = Math.floor(n / 2);
                base *= base;
                if (base > m) return 2;
            }
        }
        if (ans === m) return 1;
        return 0;
    }

    // Function to find the Nth root of M using Binary Search
    NthRoot(N, M) {
        let low = 1, high = M;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            let midN = this.helperFunc(mid, N, M);

            if (midN === 1) return mid; // Found exact root
            else if (midN === 0) low = mid + 1; // Move right
            else high = mid - 1; // Move left
        }
        return -1; // No integer root found
    }
}

// Test case
let n = 3, m = 27;
let sol = new Solution();
let ans = sol.NthRoot(n, m);
console.log("The answer is:", ans);
