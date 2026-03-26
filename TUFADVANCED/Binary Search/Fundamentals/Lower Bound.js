// Lower Bound
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a sorted array of nums and an integer x, write a program to find the lower bound of x. The lower bound algorithm finds the first or the smallest index in a sorted array where the value at that index is greater than or equal to a given key i.e. x.

// If no such index is found, return the size of the array.


// Examples:
// Input : nums= [1,2,2,3], x = 2

// Output:1

// Explanation: Index 1 is the smallest index such that arr[1] >= x.

// Input : nums= [3,5,8,15,19], x = 9

// Output: 3

// Explanation: Index 3 is the smallest index such that arr[3] >= x.

// Input : nums= [3,5,8,15,19], x = 3

// Output:
// 3
// 1
// 0
// 2

// Submit
// Constraints:
//   1 <= nums.length <= 105
//   -105 < nums[i], x < 105
//   nums is sorted in ascending order.

// Similar Problems

// Hint 1
// It’s not just about finding x; you’re looking for the first index where the array value is greater than or equal to x.Think of it as finding where x "fits" in the array while maintaining the sorted order.

// Hint 2
// "Use binary search logic but modify the condition for moving the pointers. If nums[mid]≥x, the answer might lie to the left, so move the high pointer. Otherwise, move the low pointer to search the right half."

//Brute


class Solution {
    // Function to find the lower bound
    lowerBound(nums, x) {
        const n = nums.length;
        for (let i = 0; i < n; i++) {
            /* Check the condition for 
               the current element */
            if (nums[i] >= x) {
                // If lower bound is found
                return i;
            }
        }
        /* If lower bound of 
           target is not found */
        return n;
    }
}

// Sample array and target
const arr = [1, 2, 2, 3];
const x = 2;

// Create an instance of the Solution class
const sol = new Solution();

// Function call to find the lower bound
const ind = sol.lowerBound(arr, x);

console.log("The lower bound is the index:", ind);

//Optiml
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Lower%20Bound/1.png-wyRbOymL
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Lower%20Bound/2.png--dCQ-DKk
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Lower%20Bound/3.png-BvHHUl4W


class Solution {
    // Function to find the lower bound
    lowerBound(nums, x) {
        let low = 0, high = nums.length - 1;
        let ans = nums.length;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            /* Check if mid element 
               is a potential answer */
            if (nums[mid] >= x) {
                ans = mid;

                // Search left half
                high = mid - 1;
            } 
            else {
                // Search right half
                low = mid + 1;
            }
        }
        return ans;
    }
}

// Sample array and target
const nums = [1, 2, 2, 3];
const x = 2;

// Create an instance of the Solution class
const sol = new Solution();

// Function call to find the lower bound
const ind = sol.lowerBound(nums, x);

console.log("The lower bound is the index:", ind);