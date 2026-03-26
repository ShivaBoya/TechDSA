// Upper Bound
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a sorted array of nums and an integer x, write a program to find the upper bound of x. The upper bound algorithm finds the first or the smallest index in a sorted array where the value at that index is greater than a given key i.e. x.

// If no such index is found, return the size of the array.


// Examples:
// Input : n= 4, nums = [1,2,2,3], x = 2

// Output:3

// Explanation: Index 3 is the smallest index such that arr[3] > x.

// Input : n = 5, nums = [3,5,8,15,19], x = 9

// Output: 3

// Explanation: Index 3 is the smallest index such that arr[3] > x.

// Input : n = 5, nums = [3,5,8,15,19], x = 3

// Output:
// 3
// 0
// 1
// 2

// Submit
// Constraints:
//   1 <= nums.length <= 105
//   -105 < nums[i], x < 105
//   nums is sorted in ascending order.

// Similar Problems

// Hint 1
// "The upper bound doesn’t care about whether x exists in the array. It’s about finding the smallest index where nums[index]>x."

// Hint 2
// "Use the usual binary search setup, but adjust the condition: If nums[mid]>x, the result could be at mid, so move the high pointer to search the left half. Otherwise, move the low pointer to search the right half. Stop when the low pointer overtakes the high pointer."

//Brute
class Solution {
    // Function to find the upper bound
    upperBound(nums, x) {
        let n = nums.length;
        // Iterate over each element
        for (let i = 0; i < n; i++) {
            /* Return the index if the 
               element is greater than x */
            if (nums[i] > x) {
                return i;
            }
        }
        /* If no element is greater 
           than x, return n */
        return n;
    }
}

const nums = [3, 5, 8, 9, 15, 19];
const x = 9;

// Create an instance of the Solution class
const solution = new Solution();

// Find the upper bound index for x
const ind = solution.upperBound(nums, x);

console.log("The upper bound is the index:", ind);

//Optimal
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Upper%20Bound/1.png-8FGXQlrV
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Upper%20Bound/2.png-SiJZMOdJ

https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Upper%20Bound/3.png-yKU4r7N_


class Solution {
    // Function to find the upper bound
    upperBound(nums, x) {
        let low = 0, high = nums.length - 1;
        let ans = nums.length;

        // Binary search to find the upper bound
        while (low <= high) {
            // Calculate mid index
            let mid = Math.floor((low + high) / 2);

            /* Update ans if current element
               element is greater than x */
            if (nums[mid] > x) {
                ans = mid;
                high = mid - 1;
            } 
            // Otherwise, move to the right half
            else {
                low = mid + 1;
            }
        }
        return ans;
    }
}

const nums = [1, 2, 2, 3];
const x = 2;

// Create an instance of the Solution class
const sol = new Solution();

// Function call to find the upper bound
const ind = sol.upperBound(nums, x);

console.log("The upper bound is the index:", ind);