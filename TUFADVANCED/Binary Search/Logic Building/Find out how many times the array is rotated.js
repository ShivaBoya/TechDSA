// Find out how many times the array is rotated
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums of size n, sorted in ascending order with distinct values. The array has been right rotated an unknown number of times, between 0 and n-1 (including). Determine the number of rotations performed on the array.


// Examples:
// Input : nums = [4, 5, 6, 7, 0, 1, 2, 3]

// Output: 4

// Explanation: The original array should be [0, 1, 2, 3, 4, 5, 6, 7]. So, we can notice that the array has been rotated 4 times.

// Input: nums = [3, 4, 5, 1, 2]

// Output: 3

// Explanation: The original array should be [1, 2, 3, 4, 5]. So, we can notice that the array has been rotated 3 times.

// Input: nums = [4, 5, 1, 2]

// Output:
// 2
// 3
// 0
// 1

// Submit
// Constraints:
//  n == nums.length
//  1 <= n <= 104
//  -104 <= nums[i] <= 104
//  All the integers of nums are unique.

// Hint 1
// The rotation count is equivalent to the index of the smallest element (pivot) in the rotated sorted array.

// Hint 2
// "Use binary search to locate the smallest element (pivot) efficiently: If nums[mid] > nums[high], the pivot lies in the right half. Update low = mid + 1. If nums[mid] <= nums[high], the pivot lies in the left half or is the middle element itself. Update high = mid."


//brute

class Solution {
    /* Function to find the number of
       rotations in a rotated sorted array */
    findKRotation(nums) {
        // Get the size of the array
        let n = nums.length;
        
        /* Initialize variables to store
           minimum value and its index */
        let ans = Infinity;
        let index = -1;
        
        /* Iterate through the array to
           find the smallest element */
        for (let i = 0; i < n; i++) {
            if (nums[i] < ans) {
                ans = nums[i];  
                index = i;      
            }
        }
        // Return the index of smallest element
        return index;
    }
}

let nums = [4, 5, 6, 7, 0, 1, 2, 3];  

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.findKRotation(nums);

console.log(`The array is rotated ${ans} times.`);

//Optimal
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Find%20out%20how%20many%20times%20the%20array%20is%20rotated/1.png-FOn1LlEX

https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Find%20out%20how%20many%20times%20the%20array%20is%20rotated/2.png-GzargEmk

https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Find%20out%20how%20many%20times%20the%20array%20is%20rotated/3.png-JJNANUjC
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Find%20out%20how%20many%20times%20the%20array%20is%20rotated/4.png-f5CUpzzI
class Solution {
    /* Function to find the number of
       rotations in a rotated sorted array */
    findKRotation(nums) {
        let low = 0, high = nums.length - 1;
        let ans = Infinity;
        let index = -1;
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            
            /* Search space is already sorted
               then nums[low] will always be
               the minimum in that search space */
            if (nums[low] <= nums[high]) {
                if (nums[low] < ans) {
                    index = low;
                    ans = nums[low];
                }
                break;
            }
            
            // If left part is sorted update the ans
            if (nums[low] <= nums[mid]) {
                if (nums[low] < ans) {
                    index = low;
                    ans = nums[low];
                }
                // Eliminate left half
                low = mid + 1;
            } else {
                /* update the ans if it 
                is less than nums[mid] */
                if (nums[mid] < ans) {
                    index = mid;
                    ans = nums[mid];
                }
                // Eliminate right half
                high = mid - 1;
            }
        }
        // Return the index as answer
        return index;
    }
}

let nums = [4, 5, 6, 7, 0, 1, 2, 3];  

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.findKRotation(nums);

// Print the result
console.log(`The array is rotated ${ans} times.`);
