// Reverse an array
// 100
// Easy
// Companies
// Given an array nums of n integers, return reverse of the array.


// Examples:
// Input : nums = [1, 2, 3, 4, 5]

// Output : [5, 4, 3, 2, 1]

// Input : nums = [1, 3, 3, 3, 5]

// Output : [5, 3, 3, 3, 1]

// Input : nums = [1, 2, 1]

// Output:
// [1, 2, 1]
// [1, 1, 2]
// [2, 1, 1]
// [1, 2, 2]
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Recursion/Reverse%20an%20array/-kK3zS8c9
// Submit
// Constraints:
// 1 <= n <= 100
// 1 <= nums[i] <= 100
class Solution {
    // Method to reverse the array
    reverseArray(nums) {
        // Call the helper function to reverse the array
        this.reverse(nums, 0, nums.length - 1);  
        // Return the reversed array
        return nums;  
    }

    // Helper method to reverse the array using recursion
    reverse(nums, left, right) {
        if (left >= right) {
            return;  
        }
        // Swap the elements
        [nums[left], nums[right]] = [nums[right], nums[left]];  
        // Recursive call with updated pointers
        this.reverse(nums, left + 1, right - 1);  
    }
}

// Main method for testing the reverseArray function
const solution = new Solution();
const nums = [1, 2, 3, 4, 5]; 
const result = solution.reverseArray(nums);  
console.log(result);  
