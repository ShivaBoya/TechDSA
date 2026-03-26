
// Sum of Array Elements
// 100
// Easy
// Companies
// Given an array nums, find the sum of elements of array using recursion.


// Examples:
// Input : nums = [1, 2, 3]

// Output : 6

// Explanation : The sum of elements of array is 1 + 2 + 3 => 6.
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Recursion/Sum%20of%20array%20elements/-yjjdXy7R
// Input : nums = [5, 8, 1]

// Output : 14

// Explanation : The sum of elements of array is 5 + 8 + 1 => 14.

// Input : nums = [12, 9, 17]

// Output:
// 38
class Solution {
    // Method to calculate the sum of array
    arraySum(nums) {
        // Start from index 0
        return this.sum(nums, 0);
    }

    sum(nums, left) {
        // Base case: out of bounds
        if (left >= nums.length) {
            return 0;
        }
        // Add current element and recurse
        return nums[left] + this.sum(nums, left + 1);
    }
}

// Main method for testing
const solution = new Solution();
const nums = [1, 2, 3]; 
const result = solution.arraySum(nums); 
console.log(result); 

