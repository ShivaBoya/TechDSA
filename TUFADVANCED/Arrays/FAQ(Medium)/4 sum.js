// 4 Sum
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums and an integer target. Return all quadruplets [nums[a], nums[b], nums[c], nums[d]] such that:

// ·      a, b, c, d are all distinct valid indices of nums.

// ·      nums[a] + nums[b] + nums[c] + nums[d] == target.



// Notice that the solution set must not contain duplicate quadruplets. One element can be a part of multiple quadruplets. The output and the quadruplets can be returned in any order.


// Examples:
// Input: nums = [1, -2, 3, 5, 7, 9], target = 7

// Output: [[-2, 1, 3, 5]]

// Explanation: nums[1] + nums[0] + nums[2] + nums[3] = 7

// Input: nums = [7, -7, 1, 2, 14, 3], target = 9

// Output: []

// Explanation: No quadruplets are present which add upto 9

// Input: nums = [1, 1, 3, 4, -3], target = 5

// (Give answer with the output and quadruplets sorted in ascending order)

// Output:
// [-3, 1, 3, 4]
// [[-3, 1, 4, 3], [-3, 1, 3, 4]]
// [[-3, 4, 3, 1]]
// [[-3, 1, 3, 4]]

// Submit
// Constraints:
// 1 <= nums.length <= 200
// -104 <= nums[i] <= 104
// -104 <= target <= 104

// Similar Problems

// Hint 1
// Begin by sorting the input array to simplify the identification of quadruplets and management of duplicates. Sorting ensures that duplicates are adjacent and facilitates the use of pointers for efficient searching.

// Hint 2
// Iterate through the array, fixing two elements at a time. For each pair, use the two-pointer technique on the remaining array to find pairs of numbers that sum to the complement of the fixed pair. After fixing two elements, use two pointers to traverse the remaining array, adjusting pointers based on the sum.

class Solution {
    // Function to find quadruplets with sum equal to target
    fourSum(nums, target) {
        const n = nums.length;
        const resultSet = new Set();
        
        // Checking all possible quadruplets
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                for (let k = j + 1; k < n; k++) {
                    for (let l = k + 1; l < n; l++) {
                        // Calculate the sum of the current quadruplet
                        const sum = nums[i] + nums[j] + nums[k] + nums[l];
                        
                        // Check if the sum matches the target
                        if (sum === target) {
                            const temp = [nums[i], nums[j], nums[k], nums[l]];
                            // Sort the quadruplet to ensure uniqueness
                            temp.sort((a, b) => a - b);
                            resultSet.add(temp.join(',')); // Use join to store as unique string
                        }
                    }
                }
            }
        }
        
        // Convert set back to array of arrays (unique quadruplets)
        const ans = Array.from(resultSet).map(item => item.split(',').map(Number));
        return ans;
    }
}

// Sample usage
const nums = [4, 3, 3, 4, 4, 2, 1, 2, 1, 1];
const target = 9;

// Create an instance of Solution class
const sol = new Solution();
const ans = sol.fourSum(nums, target);

// Print the result
console.log("The quadruplets are:");
ans.forEach(quadruplet => {
    console.log(`[${quadruplet.join(' ')}]`);
});


// Approach 
// For getting quadruplets, 4 nested loops will be used.
// The first loop(say i) will run from 0 to n-1. Inside which, there will be the second loop(say j) that will run from i+1 to n-1. The third loop(say k) that runs from j+1 to n-1. Inside loop k, the fourth loop(say l) will run from k+1 to n-1, yielding 4 elements from array for considering a quadruplet.
// Now, inside these four nested loops, check the sum of arr[i], arr[j], arr[k] and arr[l], and if it is equal to the target, sort this quadruplet and insert it in the set data structure declared to store ans. Finally, return a list of stored quadruplets.

// Complexity Analysis 
// Time Complexity: O(N4) for using 4 nested loops, where N is size of the array.

// Space Complexity: O(2 x no. of the quadruplets), for using a set data structure and a list to store the quads.