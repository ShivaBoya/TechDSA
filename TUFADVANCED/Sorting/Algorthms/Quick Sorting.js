// Quick Sorting
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers called nums, sort the array in non-decreasing order using the quick sort algorithm and return the sorted array.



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
// [2, 8, 3, 4, 5]
// [2, 7, 3, 4, 5]
// [2, 3, 3, 4, 6]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104
// nums[i] may contain duplicate values.

// Similar Problems

// Insertion Sorting


// Merge Sorting


// Heap Sort


// Bubble Sort


// Selection Sort
https://static.takeuforward.org/premium/Sorting/Algorithms/Quick%20Sorting/quicksort-mw-cPQfS

// Hint 1
// Focus on choosing a pivot element. All elements smaller than the pivot go to its left, and all larger elements go to its right. Think about recursively applying the same partitioning logic to the left and right subarrays created by the pivot.

// Hint 2
// Consider how swapping elements helps to ensure that the pivot ends up in its correct position after partitioning.
class Solution {
    // Function to partition the array
    partition(arr, low, high) {
        // Choosing a random index between low and high
        let randomIndex = low + Math.floor(Math.random() * (high - low + 1));
        // Swap the random element with the first element
        [arr[low], arr[randomIndex]] = [arr[randomIndex], arr[low]];

        // Now choosing arr[low] as the pivot after the swap
        let pivot = arr[low];
        // Starting index for left subarray
        let i = low;
        // Starting index for right subarray
        let j = high;

        while (i < j) {
            /*  Move i to the right until we find an
                element greater than the pivot  */
            while (arr[i] <= pivot && i <= high - 1) {
                i++;
            }
            /*  Move j to the left until we find an
                element smaller than the pivot  */
            while (arr[j] > pivot && j >= low + 1) {
                j--;
            }
            /*  Swap elements at i and j if i is still
                less than j  */
            if (i < j) {
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        }

        // Pivot placed in correct position
        [arr[low], arr[j]] = [arr[j], arr[low]];
        return j;
    }

    // Helper Function to perform the recursive quick sort
    quickSortHelper(arr, low, high) {
        /*  Base case: If the array has one or no
            elements, it's already sorted  */
        if (low < high) {
            // Get the partition index
            let pIndex = this.partition(arr, low, high);
            // Sort the left subarray
            this.quickSortHelper(arr, low, pIndex - 1);
            // Sort the right subarray
            this.quickSortHelper(arr, pIndex + 1, high);
        }
    }

    // Function to perform quick sort on given array
    quickSort(nums) {
        // Get the size of array
        let n = nums.length;

        // Perform quick sort
        this.quickSortHelper(nums, 0, n - 1);

        // Return sorted array
        return nums;
    }
}

let arr = [4, 6, 2, 5, 7, 9, 1, 3];
let n = arr.length;

console.log("Before Sorting Array: ");
arr.forEach(num => {
    process.stdout.write(num + " ");
});
console.log();

let solution = new Solution();

// Function call to sort the array using quick sort
let sortedArr = solution.quickSort(arr);

console.log("After Sorting Array: ");
sortedArr.forEach(num => {
    process.stdout.write(num + " ");
});
console.log();
