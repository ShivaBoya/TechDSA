// Remove duplicates from sorted array
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums sorted in non-decreasing order, remove all duplicates in-place so that each unique element appears only once. Return the number of unique elements in the array.



// If the number of unique elements be k, then,

// Change the array nums such that the first k elements of nums contain the unique values in the order that they were present originally.
// The remaining elements, as well as the size of the array does not matter in terms of correctness.


// An array sorted in non-decreasing order is an array where every element to the right of an element is either equal to or greater in value than that element.


// Examples:
// Input: nums = [0, 0, 3, 3, 5, 6]

// Output: 4

// Explanation: Resulting array = [0, 3, 5, 6, _, _]

// There are 4 distinct elements in nums and the elements marked as _ can have any value.

// Input: nums = [-2, 2, 4, 4, 4, 4, 5, 5]

// Output: 4

// Explanation: Resulting array = [-2, 2, 4, 5, _, _, _, _]

// There are 4 distinct elements in nums and the elements marked as _ can have any value.

// Input: nums = [-30, -30, 0, 0, 10, 20, 30, 30]

// Select the possible resulting array.

// Output:
// [-30, 0, 10, 20, 30, _, _]
// [-30, 0, 10, 20, 30, _, _, _]
// [-30, 10, 0, 20, 30, _, _, _]
// [-30, 0, 0, 10, 20, _, _, _]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104
// nums is sorted in non-decreasing order.

// Hint 1
// Since the array is sorted, duplicates will always be consecutive. Compare adjacent elements to identify duplicates and move unique elements forward.

// Hint 2
// Keep a counter to track the number of unique elements as you traverse the array.

class Solution {
    // Function to remove duplicates from the array
    removeDuplicates(nums) {
        
        // Set data structure to store unique elements
        let s = new Set();
        
        // Add all elements from array to the set
        for (let val of nums) {
            s.add(val);
        }
        
        // Get the number of unique elements
        let k = s.size;
        
        let j = 0;
        // Copy unique elements from set to array
        for (let val of s) {
            nums[j++] = val;
        }
        
        // Return the number of unique elements
        return k;
    }
}

// Helper function to print first n elements of the array
function printArray(nums, n) {
    for (let i = 0; i < n; i++) {
        process.stdout.write(nums[i] + " ");
    }
    console.log();
}

// Example usage
let nums = [1, 1, 2, 2, 2, 3, 3];

console.log("Original Array: ");
printArray(nums, nums.length);

// Create an instance of the Solution class
let sol = new Solution();

// Function call to remove duplicates from array
let k = sol.removeDuplicates(nums);

console.log("Array after removing the duplicates: ");
 printArray(nums, k);

// Approach 
// Declare a HashSet and traverse the array by putting every element of the array in the HashSet
// Store size of the set in a variable K. Now put all elements of the set in the array from the starting of the array and finally return K