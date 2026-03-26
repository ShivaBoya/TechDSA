// Search in rotated sorted array-II
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums, sorted in ascending order (may contain duplicate values) and a target value k. Now the array is rotated at some pivot point unknown to you. Return True if k is present and otherwise, return False.


// Examples:
// Input : nums = [7, 8, 1, 2, 3, 3, 3, 4, 5, 6], k = 3

// Output: True

// Explanation: The element 3 is present in the array. So, the answer is True.

// Input : nums = [7, 8, 1, 2, 3, 3, 3, 4, 5, 6], k = 10

// Output: False

// Explanation:The element 10 is not present in the array. So, the answer is False.

// Input : nums = [7, 8, 1, 2, 3, 3, 3, 4, 5, 6], k = 7

// Output:
// True
// False

// Submit
// Constraints:
//   1 <= nums.length <= 104
//   -104 <= nums[i] <= 104
//   nums is guaranteed to be rotated at some pivot.
//   -104 <= k <= 104

// Similar Problems

// Hint 1
// In a rotated sorted array, at least one of the two halves is guaranteed to be sorted. Identify this sorted half by comparing nums[mid] with nums[low] and nums[high]. Use this information to decide where the target might lie and narrow down the search space.

// Hint 2
// Duplicates complicate determining the sorted half. When nums[low] == nums[mid] == nums[high], you cannot deduce which half is sorted. In this case, increment low or decrement high to skip duplicates and continue the binary search.

//Brute

class Solution {
    // Function to search for the target element in a rotated sorted array
    searchInARotatedSortedArrayII(arr, target) {
        let n = arr.length; 
        
        // Traverse the array to find the target element
        for (let i = 0; i < n; i++) {
            // If the current element matches the target, return true
            if (arr[i] === target) return true;
        }
        // If the target is not found, return false
        return false;
    }
}

let arr = [7, 8, 1, 2, 3, 3, 3, 4, 5, 6];
let target = 3;

// Create an instance of the Solution class
let sol = new Solution();

// Function call to search for the target element
let result = sol.searchInARotatedSortedArrayII(arr, target);

if (!result)
    console.log("Target is not present.");
else
    console.log("Target is present in the array.");

//Optimal
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//Image%20Fixes.png-7_ZE-r2a
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//Image%20Fixes%20(1).png-CHOXxzUB
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//Image%20Fixes%20(2).png-r1gWzedq
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//Image%20Fixes%20(3).png-_XYysyk2
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//image.png-F5WP24L0


class Solution {
    /* Function to search for the target element 
       in a rotated sorted array with duplicates */
    searchInARotatedSortedArrayII(arr, target) {
        let n = arr.length;
        let low = 0, high = n - 1;
        
        // Applying binary search algorithm 
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            // Check if mid points to the target
            if (arr[mid] === target) return true;

            /* Handle duplicates: if arr[low], arr[mid], 
               and arr[high] are equal */
            if (arr[low] === arr[mid] && arr[mid] === arr[high]) {
                low = low + 1;
                high = high - 1;
                continue;
            }

            // Check if the left part is sorted
            if (arr[low] <= arr[mid]) {
                /* Eliminate the right part if target
                   exists in the left sorted part */
                if (arr[low] <= target && target <= arr[mid]) {
                    high = mid - 1;
                } 
                // Otherwise eliminate the left part
                else {
                    low = mid + 1;
                }
            } else {
                /* If the right part is sorted and
                   target exists in the right sorted
                   part, eliminate the left part */
                if (arr[mid] <= target && target <= arr[high]) {
                    low = mid + 1;
                } 
                // Otherwise eliminate the right part
                else {
                    high = mid - 1;
                }
            }
        }
        // If target is not found
        return false;
    }
}

let arr = [7, 8, 1, 2, 3, 3, 3, 4, 5, 6];
let target = 3; 

// Create an instance of the Solution class
let sol = new Solution();

// Function call to search for the target element
let result = sol.searchInARotatedSortedArrayII(arr, target);

if (!result)
    console.log("Target is not present.");
else
    console.log("Target is present in the array.");