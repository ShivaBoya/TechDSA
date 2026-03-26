// Missing Element in Sorted Array
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums which is sorted in ascending order and all of its elements are unique and given also an integer k, return the kth missing number starting from the leftmost number of the array.




// Examples:
// Input: nums = [4,7,9,10], k = 1

// Output: 5

// Explanation: The first missing number is 5.



// Input: nums = [4,7,9,10], k = 3

// Output: 8

// Explanation: The missing numbers are [5,6,8,...], hence the third missing number is 8.



// Input : nums = [1,2,3,4,10] , k = 11



// Output:
// 21
// 16
// 14
// 15

// Submit
// Constraints:
// 1 <= nums.length <= 5 * 104

// 1 <= nums[i] <= 107

// nums is sorted in ascending order, and all the elements are unique.

// 1 <= k <= 108




// Similar Problems

// Hint 1
// The expected number at index i is nums[0]+i. If nums[i] is greater than this, the difference tells us how many numbers are missing up to that point.

// Hint 2
// Instead of checking all missing numbers sequentially, use binary search to locate where the kth missing number lies.

