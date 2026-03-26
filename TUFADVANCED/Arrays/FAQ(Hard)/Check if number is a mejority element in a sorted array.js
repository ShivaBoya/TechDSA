// Check If a Number Is a Majority Element in a Sorted Array
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums sorted in non-decreasing order and an integer target, return true if target is a majority element, or false otherwise.



// A majority element in an array nums is an element that appears more than nums.length / 2 times in the array.




// Examples:
// Input: nums = [1,2,3,3,3,3,3,4,5], target = 3 

// Output: true 

// Explanation: The value 3 appears 5 times and the length of the array is 9. Thus, 3 is a majority element because 5 > 9/2 is true.

// Input: nums = [7,8,8,8,9,9,9,10,11], target = 8 

// Output: false 

// Explanation: The value 8 appears 3 times and the length of the array is 9. Thus, 8 is not a majority element because 3 > 9/2 is false.

// Input: nums = [3,3,3,3,3,5,5,5,5,5], target = 3 

// Output:
// true
// false

// Submit
// Constraints:
// 1 <= nums.length <= 1000
// 1 <= nums[i], target <= 10^9
// nums is sorted in non-decreasing order.

// Similar Problems

// Hint 1
// Since the array is sorted in non-decreasing order, if a number appears multiple times, all its occurrences will be grouped together. This property allows efficient searching and counting using binary search techniques.

// Hint 2
// To determine how many times the target appears, find its first and last index in the array using binary search. The frequency is then lastIndex - firstIndex + 1. If this count exceeds n // 2, the target is a majority element.
https://static.takeuforward.org/premium/Easy/Check%20If%20a%20Number%20Is%20a%20Majority%20Element%20in%20a%20Sorted%20Array/Brute%20Force-gQdYHCIh
// Function to check if a number is a majority element
function isMajorityElement(nums, target) {
    // Count occurrences of target in nums using reduce
    let count = nums.reduce((acc, num) => acc + (num === target ? 1 : 0), 0);

    // Check if count is more than half the length of the array
    return count > Math.floor(nums.length / 2);
}

// Main execution
const nums = [1, 2, 3, 3, 3, 3, 3, 4, 5];
const target = 3;

// Call the function and print the result
console.log(isMajorityElement(nums, target)); // Output: true

// Approach
// Initialize a counter.
// Traverse the entire array:
// When the value in the array matches the target, increment the counter.
// After the loop, check if the count is more than half the array size.
// If yes, then return true. Else, return false.

// Complexity Analysis
// Time Complexity: O(N), as we scan the entire array of length N.
// Space Complexity: O(1), We only use a counter.