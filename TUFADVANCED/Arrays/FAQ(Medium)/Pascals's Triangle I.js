// Pascal's Triangle I
// 100
// Easy
// Given two integers r and c, return the value at the rth row and cth column (1-indexed) in a Pascal's Triangle.



// In Pascal's triangle:

// The first row has one element with a value of 1.
// Each row has one more element in it than its previous row.
// The value of each element is equal to the sum of the elements directly above it when arranged in a triangle format.



// Examples:
// Input: r = 4, c = 2

// Output: 3

// Explanation: The Pascal's Triangle is as follows:

// 1

// 1 1

// 1 2 1

// 1 3 3 1

// ....

// Thus, value at row 4 and column 2 = 3

// Input: r = 5, c = 3

// Output: 6

// Explanation: The Pascal's Triangle is as follows:

// 1

// 1 1

// 1 2 1

// 1 3 3 1

// 1 4 6 4 1

// ....

// Thus, value at row 5 and column 3 = 6

// Input: r = 6, c = 2

// Output:
// 10
// 5
// 1
// 4

// Submit
// Constraints:
// 1 <= r, c <= 30
// c <= r
// All values will fit inside a 32-bit integer.
class Solution {
    // Function to print the element in rth row and cth column 
    pascalTriangleI(r, c) {
        return this.nCr(r - 1, c - 1);
    }

    // Function to calculate nCr
    nCr(n, r) {
        // Choose the smaller value for lesser iterations
        if (r > n - r) r = n - r;
        
        // base case
        if (r === 1) return n;
        
        let res = 1; // to store the result 
        
        // Calculate nCr using iterative method avoiding overflow 
        for (let i = 0; i < r; i++) {
            res = res * (n - i);
            res = res / (i + 1);
        }
        
        return res; // return the result 
    }
}

// row number
let r = 5; 
// col number
let c = 3;

// Create an instance of the Solution class
let sol = new Solution();

// Function call to print the element in rth row and cth column 
let ans = sol.pascalTriangleI(r, c);

console.log("The element in the rth row and cth column in pascal's triangle is: " + ans);

// Approach:

// Identify the given row and column position in Pascal's Triangle.
// Compute the binomial coefficient nCr using the formula nCr = n! / (r! * (n-r)!).
// Optimize the calculation by selecting the smaller value between r and (n-r) to minimize iterations.
// Initialize the result as 1. Iterate through the range, updating the result using multiplication and division to prevent overflow.
// Return the computed nCr, which represents the value at the specified position in Pascal's Triangle.
