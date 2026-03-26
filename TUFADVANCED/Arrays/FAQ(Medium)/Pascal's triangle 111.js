// Pascal's Triangle III
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer n, return the first n (1-Indexed) rows of Pascal's triangle.



// In Pascal's triangle:

// The first row has one element with a value of 1.
// Each row has one more element in it than its previous row.
// The value of each element is equal to the sum of the elements directly above it when arranged in a triangle format.

// Examples:
// Input: n = 4

// Output: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]

// Explanation: The Pascal's Triangle is as follows:

// 1

// 1 1

// 1 2 1

// 1 3 3 1

// 1st Row has its value set to 1.

// All other cells take their value as the sum of the values directly above them

// Input: n = 5

// Output: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]

// Explanation: The Pascal's Triangle is as follows:

// 1

// 1 1

// 1 2 1

// 1 3 3 1

// 1 4 6 4 1

// 1st Row has its value set to 1.

// All other cells take their value as the sum of the values directly above them

// Input: n = 3

// Output:
// [[1], [1, 1], [1, 3, 1]]
// [[1], [1, 1], [1, 2, 1]]
// [[1], [1, 1], [2, 3, 2]]
// [[1], [1, 1], [1, 3, 1], [1, 4, 4, 1]

// Submit
// Constraints:
// 1 <= n <= 30
// All values will fit inside a 32-bit integer.

// Hint 1
// Each element in a row (except the first and last) is the sum of the two elements directly above it from the previous row. This recursive relationship can be used to compute Pascal's triangle row by row.

// Hint 2
// For each row, initialize the first and last elements as 1. Compute the middle elements using values from the previous row

class Solution {
    // Function to generate a single row of Pascal's Triangle
    generateRow(row) {
        let ans = 1;
        let ansRow = [];
        
        // Inserting the 1st element
        ansRow.push(1);

        // Calculate the rest of the elements
        for (let col = 1; col < row; col++) {
            ans = ans * (row - col);
            ans = ans / col;
            ansRow.push(ans);
        }
        
        return ansRow; // Return the computed row
    }

    // Function to generate Pascal's Triangle up to n rows
    pascalTriangleIII(n) {
        let pascalTriangle = [];

        // Compute the entire Pascal's Triangle
        for (let row = 1; row <= n; row++) {
            pascalTriangle.push(this.generateRow(row));
        }
        
        //return the pascalTriangle
        return pascalTriangle;
    }
}

const n = 5;
const sol = new Solution();

// Generate Pascal's Triangle with n rows
const pascalTriangle = sol.pascalTriangleIII(n);

// Output the Pascal's Triangle
pascalTriangle.forEach(row => {
    row.forEach(element => {
        process.stdout.write(element + " ");
    });
    console.log();
});


// Approach:

// Create a 2D list to hold the values of Pascal's Triangle.
// For each row i from 0 to n-1, create a list to hold the values of the current row.
// Generate the row i using the method discussed in Pascal's triangle-II.
// Append the current row to the triangle. Once all rows are computed, return the triangle.