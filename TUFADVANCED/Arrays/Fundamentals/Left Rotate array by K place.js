// Left Rotate Array by K Places
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums and a non-negative integer k, rotate the array to the left by k steps.


// Examples:
// Input: nums = [1, 2, 3, 4, 5, 6], k = 2

// Output: nums = [3, 4, 5, 6, 1, 2]

// Explanation: rotate 1 step to the left: [2, 3, 4, 5, 6, 1]

// rotate 2 steps to the left: [3, 4, 5, 6, 1, 2]

// Input: nums = [3, 4, 1, 5, 3, -5], k = 8

// Output: nums = [1, 5, 3, -5, 3, 4]

// Explanation: rotate 1 step to the left: [4, 1, 5, 3, -5, 3]

// rotate 2 steps to the left: [1, 5, 3, -5, 3, 4]

// rotate 3 steps to the left: [5, 3, -5, 3, 4, 1]

// rotate 4 steps to the left: [3, -5, 3, 4, 1, 5]

// rotate 5 steps to the left: [-5, 3, 4, 1, 5, 3]

// rotate 6 steps to the left: [3, 4, 1, 5, 3, -5]

// rotate 7 steps to the left: [4, 1, 5, 3, -5, 3]

// rotate 8 steps to the left: [1, 5, 3, -5, 3, 4]

// Input: nums = [1, 2, 3, 4, 5], k = 4

// Output:
// [1, 2, 3, 4, 5]
// [2, 3, 4, 5, 1]
// [5, 1, 3, 2, 4]
// [5, 1, 2, 3, 4]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104
// 0 <= k <= 105

// Similar Problems

// Rotate List


// Reverse Words in a String II

// TUF Logo

// Maximum Number of Matching Indices After Right Shifts

// TUF Logo

// Hint 1
// Split the array into two parts at index k: the first k elements and the rest. Then rearrange the two parts to place the second part before the first part.

// Hint 2
// Think about how you can achieve the rotation by reversing parts of the array rather than using extra space.
class Solution {
    // Function to rotate the array to the left by k positions
    rotateArray(nums, k) {
        let n = nums.length; // Size of array
        k = k % n; // To avoid unnecessary rotations

        let temp = [];

        // Store first k elements in a temporary array
        for (let i = 0; i < k; i++) {
            temp.push(nums[i]);
        }

        // Shift n-k elements of given array to the front
        for (let i = k; i < n; i++) {
            nums[i - k] = nums[i];
        }

        // Copy back the k elements at the end
        for (let i = 0; i < k; i++) {
            nums[n - k + i] = temp[i];
        }
    }
}

// Helper function to print the array
function printArray(nums) {
    console.log(nums.join(' '));
}

const nums = [1, 2, 3, 4, 5, 6];
const k = 2;

console.log("Initial array: ");
printArray(nums);

// Create an instance of the Solution class
const sol = new Solution();

/* Function call to rotate the
array to the left by k places */
sol.rotateArray(nums, k);

console.log(`Array after rotating elements by ${k} places: `);
printArray(nums);

// Approach:

// First, calculate the effective number of rotations by taking the modulo of K with the array size to avoid unnecessary rotations.
// Create a temporary array to store the first K elements of the array.
// Shift the remaining (N - K) elements of the array to the front.
// Copy the stored K elements from the temporary array to the end of the array.
// The array is now rotated to the left by K places.