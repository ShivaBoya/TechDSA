// Count Inversions
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer array nums. Return the number of inversions in the array.



// Two elements a[i] and a[j] form an inversion if a[i] > a[j] and i < j.

// It indicates how close an array is to being sorted.
// A sorted array has an inversion count of 0.
// An array sorted in descending order has maximum inversion.

// Examples:
// Input: nums = [2, 3, 7, 1, 3, 5]

// Output: 5

// Explanation: The responsible indexes are:

// nums[0], nums[3], values: 2 > 1 & indexes: 0 < 3

// nums[1], nums[3], values: 3 > 1 & indexes: 1 < 3

// nums[2], nums[3], values: 7 > 1 & indexes: 2 < 3

// nums[2], nums[4], values: 7 > 3 & indexes: 2 < 4

// nums[2], nums[5], values: 7 > 5 & indexes: 2 < 5

// Input: nums = [-10, -5, 6, 11, 15, 17]

// Output: 0

// Explanation: nums is sorted, hence no inversions present.

// Input: nums = [9, 5, 4, 2]

// Output:
// 0
// 1
// 6
// 8

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104

// Hint 1
// We can use Merge Sort to count inversions efficiently in O(n log n). While merging, if nums[i] > nums[j], all elements from i onward in the left half form inversions with nums[j].

// Hint 2
// If values in nums are bounded, a Fenwick Tree or Segment Tree can be used to count elements greater than nums[j] before index j in O(n log n).

class Solution {
    // Function to find number of inversions in an array
    numberOfInversions(nums) {
        
        // Size of the array
        let n = nums.length;

        // Count the number of pairs
        let cnt = 0;

        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                
                /* If nums[i] is greater than
                nums[j], increase count by 1*/
                if (nums[i] > nums[j]) {
                    cnt++;
                }
            }
        }

        // Return the count of inversions
        return cnt;
    }
}

const nums = [5, 4, 3, 2, 1];

//Create an instance of Solution class
const sol = new Solution();

let result = sol.numberOfInversions(nums);

// Print the number of inversions found
console.log(`The number of inversions is: ${result}`);

// Approach 
// Iterate in array from 0 to N-1 to select the first element in the pair. As index j should be greater than index i, inside loop i, run another loop i.e. j from i+1 to N-1. Inside this second loop, check if arr[i] is greater than arr[j] i.e. if arr[i] and arr[j] can be an inversion pair. If it satisfy the condition, increase the count by 1.
// Finally, return the count i.e. the number of such pairs.

// Complexity Analysis 
// Time Complexity: O(N2), for using 2 nested loops, where N is the size of the array.

// Space Complexity: O(1), no extra space is used.