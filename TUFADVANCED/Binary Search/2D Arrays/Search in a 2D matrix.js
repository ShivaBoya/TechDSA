// Search in a 2D matrix
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a 2-D array mat where the elements of each row are sorted in non-decreasing order, and the first element of a row is greater than the last element of the previous row (if it exists), and an integer target, determine if the target exists in the given mat or not.


// Examples:
// Input: mat = [ [1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12] ], target = 8

// Output: True

// Explanation: The target = 8 exists in the 'mat' at index (1, 3).

// Input: mat = [ [1, 2, 4], [6, 7, 8], [9, 10, 34] ], target = 78

// Output: False

// Explanation: The target = 78 does not exist in the 'mat'. Therefore in the output, we see 'false'.

// Input: mat = [ [1, 2, 4], [6, 7, 8], [9, 10, 34] ], target = 7

// Output:
// True
// False

// Submit
// Constraints:
//   n == mat.length
//   m == mat[i].length
//   1 <= m, n <= 100
//   -104 <= mat[i][j], target <= 104

// Similar Problems

// Hint 1
// Treat the matrix as a 1D array with indices ranging from 0 to m×n−1, where m is the number of rows and n is the number of columns.

// Hint 2
// Map the 1D index mid to a 2D position using: row=mid/n, col=mid%n





//Brute

class Solution {
    
    searchMatrix(mat, target) {
        // Check if the matrix is empty
        if (mat.length === 0 || mat[0].length === 0) {
            return false;
        }
        
        let n = mat.length;    
        let m = mat[0].length; 
        
        // Traverse the matrix
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                if (mat[i][j] === target) {
                    
                    // Return true if target is found
                    return true;
                }
            }
        }
        // Return false if target is not found
        return false; 
    }
}

let matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
let target = 8;

// Create an instance of Solution class
let sol = new Solution();

let result = sol.searchMatrix(matrix, target);

// Output the result
console.log(result ? "true" : "false");

// Complexity Analysis: 
// Time Complexity: O(N X M), where N is the number of rows in the matrix, M is the number of columns in each row. As, nested loops are being used to traverse the matrix.

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).



//Better

class Solution {
    // Function to perform binary search
    binarySearch(nums, target) {
        let n = nums.length;
        let low = 0, high = n - 1;

        // Perform binary search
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
    searchMatrix(mat, target) {
        let n = mat.length;
        let m = mat[0].length;

        for (let i = 0; i < n; i++) {
            
            /* Check if there is a possibility that 
            the target can be found in current row*/
            if (mat[i][0] <= target && target <= mat[i][m - 1]) {
                
                /* Return result fetched 
                from helper function*/
                return this.binarySearch(mat[i], target);
            }
        }
        // Return false if target is not found
        return false; 
    }
}

let matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
let target = 8;

// Create an instance of Solution class
let sol = new Solution();

let result = sol.searchMatrix(matrix, target);

// Output the result
console.log(result ? "true" : "false");

// Complexity Analysis: 
// Time Complexity: O(N + logM), where N is given row number, M is given column number. The rows are traversed in O(N) time complexity. Binary search is applied only once for a particular row, resulting in a time complexity of O(N + logM) instead of O(N*logM).

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).







//Optimal


https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Search%20in%20a%202D%20matrix/1.png-5gJkthM7
https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Search%20in%20a%202D%20matrix/2.png-YIylKTnx

class Solution {
    // Function to search for a given target in matrix
    searchMatrix(mat, target) {
        let n = mat.length;
        let m = mat[0].length;

        let low = 0, high = n * m - 1;
        
        // Perform binary search
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            
            // Calculate the row and column
            let row = Math.floor(mid / m);
            let col = mid % m;
            
            // If target is found return true
            if (mat[row][col] === target) return true;
            else if (mat[row][col] < target) low = mid + 1;
            else high = mid - 1;
        }
        
        // Return false if target is not found
        return false; 
    }
}

let matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
let target = 8;

// Create an instance of Solution class
let sol = new Solution();

let result = sol.searchMatrix(matrix, target);

// Output the result
console.log(result ? "true" : "false");




// Complexity Analysis: 
// Time Complexity: O(log(N*M)), where N is the number of rows in the matrix, M is the number of columns in each row. As, binary search is being applied on the 1-D array of size N*M.

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).

