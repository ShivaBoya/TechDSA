// Search insert position
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a sorted array of nums consisting of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.


// Examples:
// Input: nums = [1, 3, 5, 6], target = 5

// Output: 2

// Explanation: The target value 5 is found at index 2 in the sorted array. Hence, the function returns 2.

// Input: nums = [1, 3, 5, 6], target = 2

// Output: 1

// Explanation: The target value 2 is not found in the array. However, it should be inserted at index 1 to maintain the sorted order of the array.

// Input: nums = [1, 3, 5, 6], target = 7

// Output:
// 3
// 4
// 5
// 6

// Submit
// Constraints:
//   1 <= nums.length <= 105
//   -105 <= nums[i] <= 105
//   nums contains distinct values sorted in ascending order.
//   -105<= target <= 105

// Hint 1
// Use the binary search algorithm to narrow down the position of the target or where it should be inserted.

// Hint 2
// "If the target is smaller than all elements, return 0 (insert at the beginning). If the target is larger than all elements, return the size of the array (insert at the end)."


//Brute
class Solution {
    /*  Public method to find the index of the 
         target or where it would be inserted */
    searchInsert(nums, target) {
        // Iterate through the array
        for (let i = 0; i < nums.length; i++) {
            /* If current element is greater than
                 or equal to the target */
            if (nums[i] >= target) {
                // Return the current index
                return i;
            }
        }
        /* If target is greater than all elements, 
             return the length of the array */
        return nums.length;
    }
}

// Example usage:
const nums = [1, 3, 5, 6];
const target = 5;

// Create an instance of the Solution class
const sol = new Solution();

// Find the insertion index
const index = sol.searchInsert(nums, target);
console.log(`The index is: ${index}`);

//Optimal
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20insert%20position/1.png-o3Jm-xZ2

https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20insert%20position/2.png-KsULlUW1
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20insert%20position/3.png-s7KTMzCe

class Solution {
    searchInsert(nums, target) {
        let n = nums.length;
        let low = 0, high = n - 1;
        let ans = n;

        // Applying Binary Search Algorithm
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            /* If mid element is greater than 
               or equal to target, update ans 
               and search the left half */
            if (nums[mid] >= target) {
                ans = mid;
                high = mid - 1;
            } 
            // Otherwise, search the right half
            else {
                low = mid + 1;
            }
        }
        return ans;
    }
}

const nums = [1, 3, 5, 6];
const target = 5;

// Create an instance of the Solution class
const sol = new Solution();

// Find the insertion index
const ind = sol.searchInsert(nums, target);

console.log("The index is:", ind);