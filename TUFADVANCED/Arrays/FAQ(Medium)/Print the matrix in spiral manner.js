// Print the matrix in spiral manner
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an M * N matrix, print the elements in a clockwise spiral manner. Return an array with the elements in the order of their appearance when printed in a spiral manner.


// Examples:
// Input: matrix = [[1, 2, 3], [4 ,5 ,6], [7, 8, 9]]

// Output: [1, 2, 3, 6, 9, 8, 7, 4, 5]

// Explanation: The elements in the spiral order are 1, 2, 3 -> 6, 9 -> 8, 7 -> 4, 5

// Input: matrix = [[1, 2, 3, 4], [5, 6, 7, 8]]

// Output: [1, 2, 3, 4, 8, 7, 6, 5]

// Explanation: The elements in the spiral order are 1, 2, 3, 4 -> 8, 7, 6, 5

// Input: matrix = [[1, 2], [3, 4], [5, 6], [7, 8]]

// Output:
// [1, 2, 3, 4, 5, 6, 7, 8]
// [1, 2, 4, 6, 8, 7, 5, 3]
// [1, 3, 5, 7, 8, 6, 4, 2]
// [1, 2, 4, 6, 7, 8, 5, 3]

// Submit
// Constraints:
// m == matrix.length
// n == matrix[i].length
// 1 <= m, n <= 100
// -100 <= matrix[i][j] <= 100

// Hint 1
// Treat the matrix as a collection of concentric rectangular layers. Traverse each layer in four steps: top row (left to right), right column (top to bottom), bottom row (right to left), and left column (bottom to top).

// Hint 2
// // Maintain four boundaries (top, bottom, left, right) to keep track of the limits of the matrix as you spiral inward.
// Approach 
// Initialize four variables top as 0, left as 0, bottom as TotalRow - 1, right as ToatalColumn - 1.
// Iterate till top is less than or equal to bottom and left less than or equal to right
// For moving left to right use a loop(say i) and add the elements. Increment top by 1.
// For moving top to bottom use another loop and add the elements in answer. Decrement right by 1.
// If top is less than or equal to bottom then for moving right to left use another loop and add the elements in answer. Decrement bottom by 1.
// If left is less than or equal to right the for moving bottom to top take another loop and add the elements in answer. Increment left by 1. Lastly, return the answer.

https://static.takeuforward.org/premium/Arrays/FAQs%20Medium/Print%20the%20matrix%20in%20spiral%20manner/-BJpvOOmp







class Solution {
   //Function to print matrix in spiral manner
    spiralOrder(matrix) {
        let ans = [];
        
        // Number of rows
        let n = matrix.length;

        // Number of columns
        let m = matrix[0].length;
        
        // Initialize pointers for traversal
        let top = 0, left = 0;
        let bottom = n - 1, right = m - 1;
        
        // Traverse the matrix in spiral order
        while (top <= bottom && left <= right) {
            // Traverse from left to right
            for (let i = left; i <= right; ++i) {
                ans.push(matrix[top][i]);
            }
            top++;
            
            // Traverse from top to bottom
            for (let i = top; i <= bottom; ++i) {
                ans.push(matrix[i][right]);
            }
            right--;
            
            // Traverse from right to left
            if (top <= bottom) {
                for (let i = right; i >= left; --i) {
                    ans.push(matrix[bottom][i]);
                }
                bottom--;
            }
            
            // Traverse from bottom to top
            if (left <= right) {
                for (let i = bottom; i >= top; --i) {
                    ans.push(matrix[i][left]);
                }
                left++;
            }
        }
        
        //Return the ans
        return ans;
    }
}

// Test the solution
let mat = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

// Create an instance of the Solution class
let finder = new Solution();

// Get spiral order using class method
let ans = finder.spiralOrder(mat);

console.log("Elements in spiral order are:", ans.join(" "));
