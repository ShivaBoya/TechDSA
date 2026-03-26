// Insertion Sorting
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers called nums, sort the array in non-decreasing order using the insertion sort algorithm and return the sorted array.



// A sorted array in non-decreasing order is an array where each element is greater than or equal to all preceding elements in the array.


// Examples:
// Input: nums = [7, 4, 1, 5, 3]

// Output: [1, 3, 4, 5, 7]

// Explanation: 1 <= 3 <= 4 <= 5 <= 7.

// Thus the array is sorted in non-decreasing order.

// Input: nums = [5, 4, 4, 1, 1]

// Output: [1, 1, 4, 4, 5]

// Explanation: 1 <= 1 <= 4 <= 4 <= 5.

// Thus the array is sorted in non-decreasing order.

// Input: nums = [3, 2, 3, 4, 5]

// Output:
// [2, 3, 3, 4, 5]
// [2, 3, 4, 4, 5]
// [2, 2, 3, 4, 5]
// [5, 4, 3, 3, 2]

// Submit
// Constraints:
// 1 <= nums.length <= 1000
// -104 <= nums[i] <= 104
// nums[i] may contain duplicate values.

// Similar Problems

// Bubble Sort


// Heap Sort


// Merge Sorting


// Quick Sorting
https://static.takeuforward.org/premium/Sorting/Algorithms/Insertion%20Sorting/1.svg-Io1_SRMv

// Selection Sort


// Hint 1
// Think of the array as divided into a sorted and unsorted portion. Start with the first element as "sorted" and expand this portion by inserting elements from the unsorted part.

// Hint 2
// In cases where the key is already greater than or equal to the largest element in the sorted portion, no shifts are needed, improving efficiency for nearly sorted arrays.
class Solution {
    // Function to sort the array using insertion sort
    insertionSort(nums) {
        let n = nums.length; // Size of the array 
        
        // For every element in the array 
        for (let i = 1; i < n; i++) {
            let key = nums[i]; // Current element as key 
            let j = i - 1;
            
            // Shift elements that are greater than key by one position
            while (j >= 0 && nums[j] > key) {
                nums[j + 1] = nums[j];
                j--;
            }
            
            nums[j + 1] = key; // Insert key at correct position
        }
        
        return nums;
    }
}

// Main function
(function() {
    // Create an instance of solution class
    let solution = new Solution();
    
    let nums = [13, 46, 24, 52, 20, 9];
    
    console.log("Before Using Insertion Sort:");
    console.log(nums.join(" "));
    
    // Function call for insertion sort
    nums = solution.insertionSort(nums);
    
    console.log("After Using Insertion Sort:");
    console.log(nums.join(" "));
})();
