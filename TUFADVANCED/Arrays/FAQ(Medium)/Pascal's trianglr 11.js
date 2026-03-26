// Pascal's Triangle II
// 100
// Easy
// Given an integer r, return all the values in the rth row (1-indexed) in Pascal's Triangle in correct order.



// In Pascal's triangle:

// The first row has one element with a value of 1.
// Each row has one more element in it than its previous row.
// The value of each element is equal to the sum of the elements directly above it when arranged in a triangle format.

// Examples:
// Input: r = 4

// Output: [1, 3, 3, 1]

// Explanation: The Pascal's Triangle is as follows:

// 1

// 1 1

// 1 2 1

// 1 3 3 1

// ....

// Thus the 4th row is [1, 3, 3, 1]

// Input: r = 5

// Output: [1, 4, 6, 4, 1]

// Explanation: The Pascal's Triangle is as follows:

// 1

// 1 1

// 1 2 1

// 1 3 3 1

// 1 4 6 4 1

// ....

// Thus the 5th row is [1, 4, 6, 4, 1]

// Input: r = 6

// Output:
// [1, 5, 10, 5, 1]
// [1, 4, 6, 4, 1]
// [1, 5, 10, 10, 5, 1]
// [5, 10, 15, 15,10, 5]

// Submit
// Constraints:
// 1 <= r <= 30
// All values will fit inside a 32-bit integer.
https://static.takeuforward.org/premium/Arrays/FAQs(Medium)/Pascal's%20Triangle/Image_1-LnPWYGzi
class Solution {
    // Function to return the rth row of Pascal's triangle
    pascalTriangleII(r) {
        let ans = new Array(r).fill(0); // to store the answer
        
        // Set the first element of the row as 1
        ans[0] = 1; 
        
        // Compute each element in the rth row
        for(let i = 1; i < r; i++) {
            ans[i] = (ans[i-1] * (r - i)) / i;
        }
        
        return ans; // return the result
    }
}

// row number
let r = 5; 

// Create an instance of the Solution class
let sol = new Solution(); 

// Function call to return the rth row of Pascal's triangle
let ans = sol.pascalTriangleII(r);

// Output
console.log("Row " + r + ": " + ans.join(" "));
