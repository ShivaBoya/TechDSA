// Two Sum
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums and an integer target. Return the indices(0 - indexed) of two elements in nums such that they add up to target.



// Each input will have exactly one solution, and the same element cannot be used twice. Return the answer in non-decreasing order.


// Examples:
// Input: nums = [1, 6, 2, 10, 3], target = 7

// Output: [0, 1]

// Explanation: nums[0] + nums[1] = 1 + 6 = 7

// Input: nums = [1, 3, 5, -7, 6, -3], target = 0

// Output: [1, 5]

// Explanation: nums[1] + nums[5] = 3 + (-3) = 0

// Input: nums = [-6, 7, 1, -7, 6, 2], target = 3

// Output:
// [0, 1]
// [3, 6]
// [1, 2]
// [2, 5]

// Submit
// Constraints:
// 2 <= nums.length <= 105
// -104 <= nums[i] <= 104
// -105 <= target <= 105
// Only one valid answer exists.

// Similar Problems

// Hint 1
// Use a hash map (dictionary) to store the indices of elements as you iterate through the array. This allows for efficient lookups of the complement (i.e., target−current element).

// Hint 2
// Alternatively, use two pointers, one starts at the beginning (smallest element) and the other at the end (largest element) of the sorted array.If the sum of the elements at the two pointers is less than the target, move the left

class Solution {
    /* Function to find two indices in the array `nums`
       such that their elements sum up to `target`.
    */
    twoSum(nums, target) {
        
        const n = nums.length;
        //create ans array to store ans
        let ans = [0, 0];
        
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                
                 /* if nums[i] + nums[j] is equal to 
                   target put i and j in ans */
                if (nums[i] + nums[j] === target) {
                    ans[0] = i;
                    ans[1] = j;
                    return ans;
                }
                
            }
        }
        
        //Return {-1, -1} if no such pair is found
        return [-1, -1];
    }
}

const nums = [2, 6, 5, 8, 11];
const target = 14;

// Create an instance of the Solution class
const sol = new Solution();

// Call the twoSum method to find the indices
const ans = sol.twoSum(nums, target);

console.log(`This is the answer: [${ans[0]}, ${ans[1]}]`);


// Approach 
// Iterate in array from 0 to last index of the array (lets call this variable i). Now, run another loop say(j) from i+1 to last index of the array.
// If sum of arr[i] and arr[j] equals to target then return the i and j. If no such indices are found then return -1 and -1
