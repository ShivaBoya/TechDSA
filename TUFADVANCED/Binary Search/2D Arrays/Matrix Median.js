// Matrix Median
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a 2D array matrix that is row-wise sorted. The task is to find the median of the given matrix.


// Examples:
// Input: matrix=[ [1, 4, 9], [2, 5, 6], [3, 7, 8] ] 

// Output: 5

// Explanation: If we find the linear sorted array, the array becomes 1 2 3 4 5 6 7 8 9. So, median = 5

// Input: matrix=[ [1, 3, 8], [2, 3, 4], [1, 2, 5] ] 

// Output: 3

// Explanation: If we find the linear sorted array, the array becomes 1 1 2 2 3 3 4 5 8. So, median = 3

// Input: matrix=[ [1, 4, 15], [2, 5, 6], [3, 8, 11] ] 

// Output:
// 5
// 4
// 6
// 8

// Submit
// Constraints:
//   N==matrix.size
//   M==matrix[0].size
//   1 <= N, M <= 105
//   1 <= N*M <= 106
//   1 <= matrix[i] <= 109
//  N*M is odd

// Hint 1
// Adjust the binary search range based on whether the count is greater or less than the desired position of the median.

// Hint 2
// "Since each row is sorted, count the number of elements ≤mid efficiently for each row using binary search (O(logm) per row). Sum the counts for all rows to get the total number of elements ≤ mid."





//Brute
class Solution {
    // Function to find the median of the matrix.
    findMedian(matrix) {
        let lst = [];
        let n = matrix.length;
        let m = matrix[0].length;
        
        /* Traverse the matrix and 
        copy the elements to list */
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                lst.push(matrix[i][j]);
            }
        }
        
        // Sort the list
        lst.sort((a, b) => a - b);
        
        // Return the median element
        return lst[Math.floor((n * m) / 2)];
    }
}

let matrix = [
    [1, 2, 3, 4, 5],
    [8, 9, 11, 12, 13],
    [21, 23, 25, 27, 29]
];

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.findMedian(matrix);

// Print the answer
console.log("The median element is:", ans);


// Complexity Analysis: 
// Time Complexity: O(M*N) + O(M*N(log(M*N))), where N is the number of rows in the matrix, M is the number of columns in each row. At first, the matrix is traversed to copy the elements, which takes O(MxN) time complexity. Then, the linear array of size (MxN) is sorted, which takes O(MxN log(MxN)) time complexity.

// Space Complexity: O(M*N), As a temporary list is used to store the elements of the matrix.





//Optimal


https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Matrix%20Median/1.png--wj1McOp
https://static.takeuforward.org/premium/Binary%20Search/2D%20Arrays/Matrix%20Median/2.png-8uc_Qnb_



class Solution {
    // Function to find the upper bound of an element
    upperBound(arr, x, m) {
        let low = 0, high = m - 1;
        let ans = m;
        
        // Apply binary search
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            
            // If arr[mid] > x, it can be a possible answer
            if (arr[mid] > x) {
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
    
    // Function to find the count of elements smaller than or equal to x
    countSmallEqual(matrix, n, m, x) {
        let cnt = 0;
        for (let i = 0; i < n; i++) {
            cnt += this.upperBound(matrix[i], x, m);
        }
        // Return the count
        return cnt;
    }
    
    // Function to find the median in a matrix
    findMedian(matrix) {
        let n = matrix.length;
        let m = matrix[0].length;
        
        // Initialize low and high
        let low = Number.MAX_SAFE_INTEGER;
        let high = Number.MIN_SAFE_INTEGER;
        
        // Point low and high to right elements
        for (let i = 0; i < n; i++) {
            low = Math.min(low, matrix[i][0]);
            high = Math.max(high, matrix[i][m - 1]);
        }
        
        let req = Math.floor((n * m) / 2);
        
        // Perform binary search
        while (low <= high) {
            let mid = low + Math.floor((high - low) / 2);
            
            /* Store the count of elements
            lesser than or equal to mid*/
            let smallEqual = this.countSmallEqual(matrix, n, m, mid);
            if (smallEqual <= req) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        // Return low as answer
        return low;
    }
}

const matrix = [[1, 2, 3, 4, 5],
                [8, 9, 11, 12, 13],
                [21, 23, 25, 27, 29]];

// Create an instance of Solution class
const sol = new Solution();

console.log(sol.findMedian(matrix));




// Complexity Analysis: 
// Time Complexity: O(log(max)) * O(N(logM)), where N is the number of rows in the matrix, M is the number of columns in each row. Our search space ranges from [min, max], where min is the minimum and max is the maximum element of the matrix. Binary search is applied within this search space, which operates with a time complexity of O(log(max)). Then, the countSmallEqual() function is called for each 'mid', which has a time complexity of O(N*log(M)).

// Space Complexity: As no additional space is used, so the Space Complexity is O(1).


