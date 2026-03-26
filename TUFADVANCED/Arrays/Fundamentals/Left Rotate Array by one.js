// Left Rotate Array by One
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums, rotate the array to the left by one.



// Note: There is no need to return anything, just modify the given array.


// Examples:
// Input: nums = [1, 2, 3, 4, 5]

// Output: [2, 3, 4, 5, 1]

// Explanation: Initially, nums = [1, 2, 3, 4, 5]

// Rotating once to left -> nums = [2, 3, 4, 5, 1]

// Input: nums = [-1, 0, 3, 6]

// Output: [0, 3, 6, -1]

// Explanation: Initially, nums = [-1, 0, 3, 6]

// Rotating once to left -> nums = [0, 3, 6, -1]

// Input: nums = [7, 6, 5, 4]

// Output:
// [5, 6, 4, 7]
// [5, 4, 7, 6]
// [6, 5, 4, 7]
// [4, 7, 6, 5]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104

// Hint 1
// Focus on moving the first element of the array to the end while shifting all other elements one position to the left.

// Hint 2
// Think about how swapping or overwriting elements can achieve the desired rotation within the same array.
class Solution {
    rotateArrayByOne(nums) {
        // Store the first element in a temporary variable
        const temp = nums[0];
        
        // Shift elements to the left
        for (let i = 1; i < nums.length; i++) {
            nums[i - 1] = nums[i];
        }

        // Place the first element at the end
        nums[nums.length - 1] = temp;
    }
}

// Main method for testing
const solution = new Solution();
const nums = [1, 2, 3, 4, 5];

solution.rotateArrayByOne(nums);

console.log(nums);  // Output the rotated array


// Approach
// Store the value of the first element of the array in a temporary variable.
// Iterate through the array starting from the second element.
// Shift each element one position to the left by assigning the current element to the position of its predecessor.
// After completing the iteration, place the value from the temporary variable into the last position of the array.