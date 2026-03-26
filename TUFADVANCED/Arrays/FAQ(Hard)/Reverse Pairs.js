// Reverse Pairs
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer array nums. Return the number of reverse pairs in the array.



// An index pair (i, j) is called a reverse pair if:

// 0 <= i < j < nums.length
// nums[i] > 2 * nums[j].

// Examples:
// Input: nums = [6, 4, 1, 2, 7]

// Output: 3

// Explanation: The reverse pairs are:

// (0, 2) : nums[0] = 6, nums[2] = 1, 6 > 2 * 1

// (0, 3) : nums[0] = 6, nums[3] = 2, 6 > 2 * 2

// (1, 2) : nums[1] = 4, nums[2] = 1, 4 > 2 * 1

// Input: nums = [5, 4, 4, 3, 3]

// Output: 0

// Explanation: No pairs satisfy both the conditons.

// Input: nums = [6, 4, 4, 2, 2]

// Output:
// 0
// 2
// 3
// 7

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104

// Hint 1
// Similar to counting inversions, we divide the array into two halves and count reverse pairs while merging. During merging, count the number of nums[j] where nums[i] > 2 * nums[j] for all i < j.

// Hint 2
// If values in nums are bounded, a Fenwick Tree or Segment Tree can efficiently count elements <= 2 * nums[j] in O(log n).
class Solution {
    /* Function to count reverse
    pairs where a[i] > 2 * a[j]*/
    reversePairs(nums) {
        
        // Call countPairs with the array and its length
        return this.countPairs(nums, nums.length); 
        
    }

    /* Helper function to count pairs
    satisfying the condition a[i] > 2 * a[j]*/
    countPairs(nums, n) {
        
        // Initialize count of reverse pairs
        let cnt = 0;
        
        /* Nested loops to check each
        pair (i, j) where i < j*/
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                
                /* Check if the condition 
                a[i] > 2 * a[j] holds*/
                if (nums[i] > 2 * nums[j]) {
                    
                    /* Increment count if
                    condition is satisfied*/
                    cnt++; 
                }
            }
        }
        // Return the total count of reverse pairs
        return cnt; 
    }
}


const nums = [6, 4, 1, 2, 7];

// Create an instance of the Solution class
const sol = new Solution(); 

const cnt = sol.reversePairs(nums); 

// Output the result
console.log("The number of reverse pairs is: " + cnt);


// Approach
// iterate in the array from 0 to N-1 to select the arr[i]. As index j should be greater than index i, inside loop i, run another loop i.e. j from i+1 to N-1, and select the element arr[j].
// Inside this second loop, check if arr[i] is greater than 2*arr[j] i.e. if arr[i] and arr[j] can be a pair. If they satisfy the condition, increase the count by 1. Finally, return the count as our answer.
// Complexity Analysis 
// Time Complexity: O(N2), where N is size of the given array. For using nested loops here and those two loops roughly run for N times.

// Space Complexity: O(1), no extra space is used to solve this problem.
