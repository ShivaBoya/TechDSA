// Sort an array of 0's 1's and 2's
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array nums consisting of only 0, 1, or 2. Sort the array in non-decreasing order. The sorting must be done in-place, without making a copy of the original array.


// Examples:
// Input: nums = [1, 0, 2, 1, 0]

// Output: [0, 0, 1, 1, 2]

// Explanation: The nums array in sorted order has 2 zeroes, 2 ones and 1 two

// Input: nums = [0, 0, 1, 1, 1]

// Output: [0, 0, 1, 1, 1]

// Explanation: The nums array in sorted order has 2 zeroes, 3 ones and zero twos

// Input: nums = [1, 1, 2, 2, 1]

// Output:
// [1, 1, 1, 2, 2]
// [1, 1, 2, 2, 2]
// [2, 2, 1, 1, 1]
// [1, 1, 2, 2, 1]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// nums consists of 0, 1 and 2 only.

// Similar Problems

// Hint 1
// "Use three pointers (low, mid, and high) to partition the array into three regions: Elements less than 1 (0) are moved to the left (region of 0s). Elements equal to 1 are in the middle. Elements greater than 1 (2) are moved to the right (region of 2s)."

// Hint 2
// "If the element at mid is 0, swap it with the element at low and move both pointers forward. If the element at mid is 1, move the mid pointer forward. If the element at mid is 2, swap it with the element at high and move high backward."


class Solution {
    // Function to sort the array
    sortZeroOneTwo(nums) {
        // Sort the array using Array.prototype.sort()
        nums.sort((a, b) => a - b);
    }
}

// Main function
let nums = [2, 0, 1, 1, 0, 2];

// Create an instance of Solution class
let sol = new Solution();

sol.sortZeroOneTwo(nums);

// Print the array elements
console.log(nums.join(" "));


// Approach 
// Sort the array using built-in function for sorting. It will manage to sort the array in optimal time.

// Complexity Analysis 
// Time Complexity: O(NxlogN), where N is the size of the array. As the optimal sorting take O(N * logN) time.

// Space Complexity: O(1) no extra space is used to solve the problem.

