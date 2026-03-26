// Search in rotated sorted array-I
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums, sorted in ascending order (with distinct values) and a target value k. The array is rotated at some pivot point that is unknown. Find the index at which k is present and if k is not present return -1.


// Examples:
// Input : nums = [4, 5, 6, 7, 0, 1, 2], k = 0

// Output: 4

// Explanation: Here, the target is 0. We can see that 0 is present in the given rotated sorted array, nums. Thus, we get output as 4, which is the index at which 0 is present in the array.

// Input: nums = [4, 5, 6, 7, 0, 1, 2], k = 3

// Output: -1

// Explanation: Here, the target is 3. Since 3 is not present in the given rotated sorted array. Thus, we get the output as -1.

// Input: nums = [4, 5, 6, 7, 0, 1, 2], k = 5

// Output:
// -1
// 2
// 1
// 0

// Submit
// Constraints:
//   1 <= nums.length <= 104
//   -104 <= nums[i] <= 104
//   All values of nums are unique.
//   nums is an ascending array that is possibly rotated.
//   -104 <= k <= 104

// Similar Problems

// Hint 1
// Use binary search to locate the target value while considering the rotation. During each iteration, check if the target lies in the sorted half of the array.

// Hint 2
// "Compare the mid element with the first and last elements to determine which half is sorted: If nums[mid] >= nums[low], the left half is sorted. If nums[mid] <= nums[high], the right half is sorted."

//linear Search
class Solution {
    // Function to search for the target element in the array
    search(nums, target) {
        let n = nums.length;

        // Loop through the array to find the target element
        for (let i = 0; i < n; i++) {
            // Check if the current element is the target
            if (nums[i] == target)
                // Return the index if the target is found
                return i;
        }

        // Return -1 if the target is not found
        return -1;
    }
}

let nums = [4, 5, 6, 7, 0, 1, 2];
let target = 0;

// Create an instance of the Solution class
let sol = new Solution();

// Function call to search for the target element
let result = sol.search(nums, target);

if (result == -1)
    console.log("Target is not present.");
else
    console.log("The index is:", result);

//Binary search
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20in%20rotated%20sorted%20array-I/1.png-fZ678BnA
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20in%20rotated%20sorted%20array-I/2.png-O3XlQtJ6
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20in%20rotated%20sorted%20array-I/3.png-dPXxM-xq
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20in%20rotated%20sorted%20array-I/4.png-VnJU0rc9
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Search%20in%20rotated%20sorted%20array-I/5.png-KHnI5AtE



class Solution {
    // Function to search for the target element in a rotated sorted array
    search(nums, target) {
        let low = 0, high = nums.length - 1;

        // Applying binary search algorithm
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            // Check if mid points to the target
            if (nums[mid] === target) return mid;

            // Check if the left part is sorted
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target <= nums[mid]) {
                    // Target exists in the left sorted part
                    high = mid - 1;
                } else {
                    // Target does not exist in the left sorted part
                    low = mid + 1;
                }
            } else {
                // Check if the right part is sorted
                if (nums[mid] <= target && target <= nums[high]) {
                    // Target exists in the right sorted part
                    low = mid + 1;
                } else {
                    // Target does not exist in the right sorted part
                    high = mid - 1;
                }
            }
        }
        // If target is not found
        return -1;
    }
}

let nums = [7, 8, 9, 1, 2, 3, 4, 5, 6];
let target = 1;

// Create an instance of the Solution class
let sol = new Solution();

// Function call to search for the target element
let result = sol.search(nums, target);

// Check and print the result
if (result === -1)
    console.log("Target is not present.");
else
    console.log("The index is:", result);
