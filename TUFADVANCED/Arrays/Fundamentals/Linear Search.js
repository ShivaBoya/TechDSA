// Linear Search
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums and an integer target, find the smallest index (0 based indexing) where the target appears in the array. If the target is not found in the array, return -1


// Examples:
// Input: nums = [2, 3, 4, 5, 3], target = 3

// Output: 1

// Explanation: The first occurence of 3 in nums is at index 1

// Input: nums = [2, -4, 4, 0, 10], target = 6

// Output: -1

// Explanation: The value 6 does not occur in the array, hence output is -1

// Input: nums = [1, 3, 5, -4, 1], target = 1

// Output:
// -1
// 1
// 2
// 0

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104
// -104 <= target <= 104

// Hint 1
// Start at the first element and compare it with the target. Continue until you find the target or reach the end of the array. Ensure to stop searching and return the index as soon as the target is found, as you are looking for the smallest index.

// Hint 2
// Remember to handle edge cases where the target is at the beginning or end of the array, or if it is not present at all.
https://static.takeuforward.org/premium/Arrays/Fundamentals/Linear%20Search/1.svg-T3QgDLLq
https://static.takeuforward.org/premium/Arrays/Fundamentals/Linear%20Search/2.svg-HEOKehX3
https://static.takeuforward.org/premium/Arrays/Fundamentals/Linear%20Search/3.svg-2PVccBL8



class Solution {
    linearSearch(nums, target) {
        // Traverse the entire array
        for (let i = 0; i < nums.length; i++) {

            // Check if current element is target
            if (nums[i] === target) {

                // Return if found
                return i;

            }
        }
        // If the target is not found
        return -1;
    }
}

const nums = [1, 2, 3, 4, 5];
const target = 4;

// Create an instance of the Solution class
const sol = new Solution();

// Call the linearSearch method and store the result
const result  =  sol.linearSearch(nums, target);

console.log(result);

