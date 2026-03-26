// Search in 2D matrix - II
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a 2D array matrix where each row is sorted in ascending order from left to right and each column is sorted in ascending order from top to bottom, write an efficient algorithm to search for a specific integer target in the matrix.


// Examples:
// Input: matrix = [ [1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30] ], target = 5

// Output: True

// Explanation: The target 5 exists in the matrix in the index (1,1)

// Input: matrix= [ [1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30] ], target = 20

// Output: False

// Explanation: The target 20 does not exist in the matrix.

// Input: matrix= [ [1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30] ], target = 1

// Output:
// False
// True

// Submit
// Constraints:
//   n == matrix.length
//   m == matrix[i].length
//   1 <= n, m <= 300
//   -109 <= matrix[i][j] <= 109
//   All the integers in each row are sorted in ascending order.
//   All the integers in each column are sorted in ascending order.
//   -109 <= target <= 109

// Similar Problems

// Hint 1
// Start at the top-right corner as it provides a vantage point: Moving left reduces the value. Moving down increases the value.

// Hint 2
// Perform binary search on each row to find the target. If the target may be present in multiple rows, narrow the search space by limiting to rows where row[0]≤target≤row[n−1].





//Better

class Solution {
    // Helper function to perform binary search
    binarySearch(nums, target) {
        let n = nums.length; 
        let low = 0, high = n - 1;

        // Perform the steps:
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            
            // Return true if target is found
            if (nums[mid] === target) return true;
            else if (target > nums[mid]) low = mid + 1;
            else high = mid - 1;
        }
        // Return false if target not found
        return false;
    }
    
    // Function to search for a given target in matrix
    searchMatrix(matrix, target) {
        let n = matrix.length;
        let m = matrix[0].length;
        
        // Traverse through each row
        for (let i = 0; i < n; i++) {
            
            /* Check if target is 
            present in the current row*/
            let flag = this.binarySearch(matrix[i], target);
            
            if (flag) return true;
        }
        // Return false if target is not found
        return false; 
    }
}

let matrix = [[1, 4, 7, 11, 15], 
              [2, 5, 8, 12, 19],
              [3, 6, 9, 16, 22],
              [10, 13, 14, 17, 24],
              [18, 21, 23, 26, 30]];
let target = 8;

// Create an instance of Solution class
let sol = new Solution();

let result = sol.searchMatrix(matrix, target);

// Output the result
console.log(result ? "true" : "false");


// Complexity Analysis: 
// Time Complexity: O(N * logM), where N is the number of rows in the matrix, M is the number of columns in each row. All rows are traversed in O(N) time complexity, and binary search is applied to each row. Therefore, the total time complexity is O(N*logM).

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).




//Optimal

https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Search%20in%202D%20matrix%20-%20II/1.png-fkhlv3nI

https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Search%20in%202D%20matrix%20-%20II/2.png-ef7P_0BB


class Solution {
    // Function to search for a given target in matrix
    searchMatrix(matrix, target) {
        let n = matrix.length;
        let m = matrix[0].length;
        
        // Initialize the row and col
        let row = 0, col = m - 1;

        // Traverse the matrix from (0, m-1):
        while (row < n && col >= 0) {
            
            // Return true if target is found
            if (matrix[row][col] === target) return true;
            else if (matrix[row][col] < target) row++;
            else col--;
        }
        // Return false if target not found
        return false;
    }
}

let matrix = [
    [1, 4, 7, 11, 15],
    [2, 5, 8, 12, 19],
    [3, 6, 9, 16, 22],
    [10, 13, 14, 17, 24],
    [18, 21, 23, 26, 30]
];
let target = 8;

// Create an instance of Solution class
let sol = new Solution();

let result = sol.searchMatrix(matrix, target);

// Output the result
console.log(result ? "true" : "false");




// Complexity Analysis: 
// Time Complexity: O(N + M), where N is the number of rows in the matrix, M is the number of columns in each row. Traversal starts from (0, M-1), and at most, it can end up in the cell (M-1, 0). Therefore, the total distance can be at most (N+M). Hence, the time complexity is O(N+M).

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).