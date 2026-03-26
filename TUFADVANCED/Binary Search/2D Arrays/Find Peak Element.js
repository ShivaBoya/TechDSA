// Find Peak Element
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a 0-indexed n x m matrix mat where no two adjacent cells are equal, find any peak element mat[i][j] and return the array [i, j].A peak element in a 2D grid is an element that is strictly greater than all of its adjacent neighbours to the left, right, top, and bottom.



// Assume that the entire matrix is surrounded by an outer perimeter with the value -1 in each cell.



// Note: As there can be many peak values, 1 is given as output if the returned index is a peak number, otherwise 0.


// Examples:
// Input: mat=[[10, 20, 15], [21, 30, 14], [7, 16, 32]]

// Output: [1, 1]

// Explanation: The value at index [1, 1] is 30, which is a peak element because all its neighbours are smaller or equal to it. Similarly, {2, 2} can also be picked as a peak.

// Input: mat=[[10, 7], [11, 17]]

// Output : [1, 1]

// Explanation: Both 3 and 4 are peak elements so [1,0] and [0,1] are both acceptable answers.

// Input: mat=[[1, 2, 3], [4, 5, 6], [7, 8, 9]]

// Output:
// [1, 2]
// [1, 1]
// [2, 2]
// [2, 1]

// Submit
// Constraints:
//   n == mat.length
//   m == mat[i].length
//   1 <= m, n <= 500
//   1 <= mat[i][j] <= 105
//   No two adjacent cells are equal

// Similar Problems

// Hint 1
// For a given column or row, find the global maximum and compare it with its adjacent elements in the matrix.

// Hint 2
// "Start by selecting the middle column (mid) of the matrix. Find the row index of the maximum element in that column. Compare this element with its left and right neighbors: If it is greater than its neighbors, it is a peak. If a neighbor is greater, move to the left or right half of the columns based on the larger neighbor and


https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Find%20Peak%20Element-dup/image1-ozLQGy-O




class Solution {
    /*Helper function to find the index of the row
    with the maximum element in a given column*/
    maxElement(arr, col) {
        let n = arr.length;
        let max_val = Number.MIN_SAFE_INTEGER;
        let index = -1;
        
        /*Iterate through each row to find the
        maximum element in the specified column*/
        for (let i = 0; i < n; i++) {
            if (arr[i][col] > max_val) {
                max_val = arr[i][col];
                index = i;
            }
        }
        // Return the index
        return index;
    }
    
    /*Function to find a peak element in 
    the 2D matrix using binary search */
    findPeakGrid(arr) {
        let n = arr.length; 
        let m = arr[0].length;  
        
        /*Initialize the lower bound for 
        and upper bound for binary search */
        let low = 0;           
        let high = m - 1;      
        
        // Perform binary search on columns
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);   
            
            /*Find the index of the row with the 
            maximum element in the middle column*/
            let row = this.maxElement(arr, mid);
            
            /*Determine the elements to left and 
            right of middle element in the found row */
            let left = mid - 1 >= 0 ? arr[row][mid - 1] : Number.MIN_SAFE_INTEGER;
            let right = mid + 1 < m ? arr[row][mid + 1] : Number.MIN_SAFE_INTEGER;
            
            /*Check if the middle element 
            is greater than its neighbors */
            if (arr[row][mid] > left && arr[row][mid] > right) {
                return [row, mid];  
            } 
            else if (left > arr[row][mid]) {
                high = mid - 1;  
            } 
            else {
                low = mid + 1;
            }
        }
        
        // Return [-1, -1] if no peak element is found
        return [-1, -1];  
    }
}

// Example usage
let mat = [
    [4, 2, 5, 1, 4, 5],
    [2, 9, 3, 2, 3, 2],
    [1, 7, 6, 0, 1, 3],
    [3, 6, 2, 3, 7, 2]
];

//Create an instance of Solution class
let sol = new Solution();

// Call findPeakElement function and print the result
let peak = sol.findPeakGrid(mat);
console.log(`The row of peak element is ${peak[0]} and column of the peak element is ${peak[1]}`);




// Complexity Analysis: 
// Time Complexity: O(N * logM), where N is the number of rows in the matrix, M is the number of columns in each row. The complexity arises because binary search is performed on the columns, and for each mid column, a linear search through the rows is executed to find the maximum element.

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).