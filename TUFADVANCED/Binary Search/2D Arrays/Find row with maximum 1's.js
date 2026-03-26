// Find row with maximum 1's
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a non-empty grid mat consisting of only 0s and 1s, where all the rows are sorted in ascending order, find the index of the row with the maximum number of ones.

// If two rows have the same number of ones, consider the one with a smaller index. If no 1 exists in the matrix, return -1.


// Examples:
// Input : mat = [ [1, 1, 1], [0, 0, 1], [0, 0, 0] ]

// Output: 0

// Explanation: The row with the maximum number of ones is 0 (0 - indexed).

// Input: mat = [ [0, 0], [0, 0] ]

// Output: -1

// Explanation: The matrix does not contain any 1. So, -1 is the answer.

// Input : mat = [ [0, 0, 1], [0, 1, 1], [0, 1, 1] ]

// Output:
// -1
// 0
// 2
// 1

// Submit
// Constraints:
//   n == mat.length 
//   m == mat[i].length 
//   1 <= n, m <= 100 
//   mat[i][j] is either 0 or 1.

// Hint 1
// "Since rows are sorted, the first 1 in a row determines the count of 1s. If a row contains n columns and the first 1 appears at index j, then the count of 1s in that row is n−j."

// Hint 2
// For each row, use binary search to find the index of the first 1. Keep track of the row with the maximum number of 1s as you iterate through the grid.





//Linaer 
class Solution {
    /* Function to find the row 
    with the maximum number of 1's*/
    rowWithMax1s(mat) {
        let n = mat.length;
        let m = mat[0].length;
        /* Variable to store the 
        maximum count of 1's found*/
        let cnt_max = 0; 
        
        /* Variable to store the index
        of the row with max 1's*/
        let index = -1;  

        // Traverse the matrix row by row
        for (let i = 0; i < n; i++) {
            
            /* Counter for 1's 
            in the current row*/
            let cnt_ones = 0; 

            /* Count the number of 
            1's in the current row*/
            for (let j = 0; j < m; j++) {
                cnt_ones += mat[i][j];
            }

            /* Update cnt_max and index if current
            row has more 1's than previously found*/
            if (cnt_ones > cnt_max) {
                cnt_max = cnt_ones;
                index = i;
            }
        }

        /* Return the index of the row 
        with the maximum number of 1's*/
        return index;
    }
}

const matrix = [[1, 1, 1], [0, 0, 1], [0, 0, 0]];

//Create an instance of Solution class
const sol = new Solution();

// Print the answer
console.log("The row with maximum number of 1's is: " + sol.rowWithMax1s(matrix));



// Complexity Analysis: 
// Time Complexity: O(N X M), where N is the number of rows in the matrix, M is the number of columns in each row. As, nested loops are being used to traverse the matrix.

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).

//Binary search

https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Find%20row%20with%20maximum%201's/1.png-8ktQE0cj
https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Find%20row%20with%20maximum%201's/2.png-ajpNS9qC
https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Find%20row%20with%20maximum%201's/3.png-qmtStIx0




class Solution {
    // Helper function to find the lower bound of 1.
    lowerBound(arr, n, x) {
        let low = 0, high = n - 1;
        let ans = n;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
                
            /* If element at mid is greater than or equal 
               to x then it could be a possible answer. */
            if (arr[mid] >= x) {
                ans = mid;
                
                // Look for smaller index on the left
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        // Return the answer
        return ans;
    }
    
    /* Function to find the row 
       with the maximum number of 1's */
    rowWithMax1s(mat) {
        let n = mat.length;
        let m = mat[0].length;
        
        /* Variable to store the 
           maximum count of 1's found */
        let cnt_max = 0; 
        
        /* Variable to store the index
           of the row with max 1's */
        let index = -1;  

        // Traverse each row of the matrix
        for (let i = 0; i < n; i++) {
            // Get the number of 1's
            let cnt_ones = m - this.lowerBound(mat[i], m, 1);
            
            /* If the current count is greater than 
               maximum, store the index of current row
               and update the maximum count. */
            if (cnt_ones > cnt_max) {
                cnt_max = cnt_ones;
                index = i;
            }
        }

        /* Return the index of the row 
           with the maximum number of 1's */
        return index;
    }
}

const matrix = [[1, 1, 1], [0, 0, 1], [0, 0, 0]];

// Create an instance of Solution class
const sol = new Solution();

// Print the answer
console.log("The row with maximum number of 1's is: " + sol.rowWithMax1s(matrix));



// Complexity Analysis: 
// Time Complexity:O(N * logM), where N is the number of rows in the matrix, M is the number of columns in each row. As, each row is being traversed once and then binary search is being applied for M columns of every row.

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).