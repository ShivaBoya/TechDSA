// Largest Element
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums, return the value of the largest element in the array


// Examples:
// Input: nums = [3, 3, 6, 1]

// Output: 6

// Explanation: The largest element in array is 6

// Input: nums = [3, 3, 0, 99, -40]

// Output: 99

// Explanation: The largest element in array is 99

// Input: nums = [-4, -3, 0, 1, -8]

// Output:
// 3
// 5
// 1
// 4

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104
// nums may contain duplicate elements.

// Hint 1
// Start by assuming the first element is the largest, then iterate through the array to compare each element with the current largest.

// Hint 2
// Use a single loop to traverse the array and update the largest element whenever a larger value is found.
class Solution {

    largestElement(nums) {
        // Sort array
        nums.sort((a, b) => a - b);

        /** The largest element will be at the 
           last index of the array*/
        const largest = nums[nums.length - 1];

        // Return the largest element
        return largest;
    }
}

const nums = [3, 2, 1, 5, 2];

// Create an instance of the Solution class
const sol = new Solution();

const largest = sol.largestElement(nums);

// Print the largest element
console.log(largest);
