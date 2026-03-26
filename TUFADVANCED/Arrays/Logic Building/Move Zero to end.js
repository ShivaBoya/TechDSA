// Move Zeros to End
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums, move all the 0's to the end of the array. The relative order of the other elements must remain the same. This must be done in place, without making a copy of the array.


// Examples:
// Input: nums = [0, 1, 4, 0, 5, 2]

// Output: [1, 4, 5, 2, 0, 0]

// Explanation: Both the zeroes are moved to the end and the order of the other elements stay the same

// Input: nums = [0, 0, 0, 1, 3, -2]

// Output: [1, 3, -2, 0, 0, 0]

// Explanation: All 3 zeroes are moved to the end and the order of the other elements stay the same

// Input: nums = [0, 20, 0, -20, 0, 20]

// Output:
// [0, 0, 0, 20, 20, -20]
// [-20, 20, 20, 0, 0, 0]
// [-20, 0, 0, 0, 20, 20]
// [20, -20, 20, 0, 0, 0]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <=nums[i] <= 104

// Hint 1
// Use two pointers to iterate through the array. One pointer keeps track of the current position, and the other identifies where the next non-zero element should go.

// Hint 2
// Focus on swapping non-zero elements to the front while keeping track of the current index for placing zeros at the end. Avoid creating a new array by modifying the original array directly. Shift non-zero elements left and fill zeros at the end.




class Solution {
    // Function to move zeroes to the end
    moveZeroes(nums) {
        const n = nums.length;

        /* Create a temporary array
        to store non-zero elements*/
        const temp = new Array(n).fill(0);
        let count = 0;

        // Copy non-zero elements to temp
        for (let i = 0; i < n; i++) {
            if (nums[i] !== 0) {
                temp[count++] = nums[i];
            }
        }

        // Copy non-zero elements back to nums
        for (let i = 0; i < count; i++) {
            nums[i] = temp[i];
        }

        // Fill the rest with zeroes
        for (let i = count; i < n; i++) {
            nums[i] = 0;
        }
    }
}

// Test the code
const nums = [1, 0, 2, 3, 2, 0, 0, 4, 5, 1];

// Create an instance of Solution class
const sol = new Solution();
sol.moveZeroes(nums);

console.log("Array after moving zeroes:", nums);


// Approach 
// Declare a temporary array to store all the non-zero elements. Traverse the original array and copy all non-zero elements to the temporary array.
// Overwrite the original array's starting positions with the elements from the temporary array.
// Fill the remaining positions in the original array with zeros.

