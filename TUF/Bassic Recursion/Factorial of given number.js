// Factorial of a Given Number
// 100
// Easy
// Companies
// Given an integer n, return the factorial of n.



// Factorial of a non-negative integer, is the multiplication of all integers smaller than or equal to n (use 64-bits to return answer).


// Examples:
// Input : n = 3

// Output : 6

// Explanation : Factorial = 1 * 2 * 3 => 6

// Input : n = 5

// Output : 120
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Recursion/Factorial%20of%20a%20given%20number/-MMufvEqn
// Explanation : Factorial = 1 * 2 * 3 * 4 * 5 => 120class Solution {
    class Solution {
    factorial(n) {
        // Base case: factorial of 0 or 1 is 1
        if (n <= 1) return 1;
        // Recursive case: N * factorial of N-1
        return n * this.factorial(n - 1);
    }
}

const solution = new Solution();
const N = 5; // Example input
