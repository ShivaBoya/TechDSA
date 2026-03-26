// Selection Sort
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums, sort the array in non-decreasing order using the selection sort algorithm and return the sorted array.



// A sorted array in non-decreasing order is an array where each element is greater than or equal to all previous elements in the array.


// Examples:
// Input: nums = [7, 4, 1, 5, 3]

// Output: [1, 3, 4, 5, 7]

// Explanation: 1 <= 3 <= 4 <= 5 <= 7.

// Thus the array is sorted in non-decreasing order.

// Input: nums = [5, 4, 4, 1, 1]

// Output: [1, 1, 4, 4, 5]

// Explanation: 1 <= 1 <= 4 <= 4 <= 5.

// Thus the array is sorted in non-decreasing order.

// Input: nums = [3, 2, 3, 4, 5]

// Output:
// [2, 3, 3, 4, 4]
// [2, 3, 3, 4, 5]
// [2, 3, 3, 4, 9]
// [2, 3, 3, 4, 0]

// Submit
// Constraints:
// 1 <= nums.length <= 1000
// -104 <= nums[i] <= 104
// nums[i] may contain duplicate values.

// Similar Problems

// Hint 1
// Think Small First, at each step, identify the smallest element in the unsorted portion of the array and place it in its correct position.

// Hint 2
// Use Divide and Conquer Mindset, visualize sorting as splitting the array into sorted and unsorted parts, and shrinking the unsorted part one element at a time.
https://static.takeuforward.org/premium////1.svg-4X3WfoMm
// Hint 3
// Focus on how you can repeatedly compare elements and rearrange them in-place without needing additional memory.
class Solution {
    selectionSort(nums) {
        // Loop through unsorted part of the array (0 to n-2)
        for (let i = 0; i < nums.length - 1; i++) {
            // Assume current element is the minimum
            let minIndex = i;

            // Find actual minimum in unsorted part (i+1 to n-1)
            for (let j = i + 1; j < nums.length; j++) {
                if (nums[j] < nums[minIndex]) {
                    minIndex = j;
                }
            }

            // Swap only if minIndex changed (optimization)
            if (minIndex != i) {
                [nums[i], nums[minIndex]] = [nums[minIndex], nums[i]];
            }
        }

        return nums;
    }
}

// Example usage:
const solution = new Solution();
console.log(solution.selectionSort([64, 25, 12, 22, 11]));
