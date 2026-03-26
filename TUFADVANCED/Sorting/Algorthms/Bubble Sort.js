// Bubble Sort
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers called nums,sort the array in non-decreasing order using the bubble sort algorithm and return the sorted array.



// A sorted array in non-decreasing order is an array where each element is greater than or equal to all preceding elements in the array.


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
// [2, 3, 3, 4, 5]
// Constraints:
// 1 <= nums.length <= 1000
// -104 <= nums[i] <= 104
// nums[i] may contain duplicate values.

// Similar Problems

// Insertion Sorting


// Merge Sorting


// Heap Sort


// Quick Sorting


// Selection Sort
https://static.takeuforward.org/premium/Sorting/Algorithms/Bubble%20Sort/1.svg-pYupcMvG

// Hint 1
// Focus on comparing adjacent elements and swapping them if they are in the wrong order. Repeat this until no swaps are needed. After each iteration, the largest element in the unsorted portion moves to its correct position at the end.

// Hint 2
// For Optimization, Think about stopping the algorithm early if no swaps occur during an iteration, indicating the array is already sorted.
class Solution {
// Bubble  Sort Function
    bubbleSort(nums) {
        let n = nums.length;
        // Traverse through the array
        for (let i = n - 1; i >= 0; i--) {
            // Track if swaps are made
            let isSwapped = false;
            for (let j = 0; j <= i - 1; j++) {
                // Swap if next element is smaller
                if (nums[j] > nums[j + 1]) {
                    [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
                    isSwapped = true;
                }
            }
            /** Break out of loop
          if no swaps done*/
            if (!isSwapped) {
                break;
            }
        }
        return nums;
    }
}

// Create an instance of solution class
let solution = new Solution();

let nums = [7, 4, 1, 5, 3];

console.log("Array Before Using Bubble Sort:", nums);

// Call the bubbleSort function
nums = solution.bubbleSort(nums);

console.log("Array After Using Bubble Sort:", nums);
