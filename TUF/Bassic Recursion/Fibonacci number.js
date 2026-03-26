// Fibonacci Number
// 100
// Easy
// Companies
// The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is,



// F(0) = 0, F(1) = 1
// F(n) = F(n - 1) + F(n - 2), for n > 1.


// Given n, calculate F(n).


// Examples:
// Input : n = 2

// Output : 1

// Explanation : F(2) = F(1) + F(0) => 1 + 0 => 1.

// Input : n = 3

// Output : 2
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Recursion/Fibonacci%20Number/-oFKJQ5te
// Explanation : F(3) = F(2) + F(1) => 1 + 1 => 2.
class Solution {
    fib(n) {
        // Base cases: F(0) = 0, F(1) = 1
        if (n === 0) return 0;
        if (n === 1) return 1;
        // Recursive case: F(n) = F(n-1) + F(n-2)
        return this.fib(n - 1) + this.fib(n - 2);
    }
}

const solution = new Solution();
const n = 5; // Example input
console.log(`Fibonacci number at position ${n} is ${solution.fibonacci(n)}`);
