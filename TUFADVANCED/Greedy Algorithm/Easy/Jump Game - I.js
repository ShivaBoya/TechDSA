// Jump Game - I
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums, each element in the array represents the maximum jump length at that position. Initially starting at the first index of the array, determine if it is possible to reach the last index. Return true if the last index can be reached, otherwise return false.


// Examples:
// Input : [2, 3, 1, 1, 4]



// Output : true



// Explanation : We can simply take Jump of 1 step at each index to reach the last index.

// Input : [3, 2, 1, 0, 4]



// Output : false



// Explanation : No matter how you make jumps you will always reach the third index (0 base) of the array.

// The maximum jump of index three is 0, So you can never reach the last index of array.

// Input : [5, 3, 2, 1, 0]

// Output:
// false
// true

// Submit
// Constraints:
// 1 <= nums.length <= 104
// 0 <= nums[i] <= 105

// Similar Problems

// Hint 1
// Maintain a variable farthest to keep track of the farthest index you can reach as you iterate through the array. For each position i, calculate the maximum reach using farthest=max(farthest,i+nums[i]). If farthest ever becomes greater than or equal to the last index, return true.

// Hint 2
// If at any index i, the farthest reachable position is less than i, it means you cannot proceed further, and reaching the last index is impossible. Exit early and return false.
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Jump%20Game%20-%20I/1.png-qO7DVnOL
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Jump%20Game%20-%20I/2.png-7O0WPREg

https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Jump%20Game%20-%20I/1.png-2Caud2wQ
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Jump%20Game%20-%20I/2.png-UwD7vD0f
class Solution {
    // To determine if last index is reachable
    canJump(nums) {
        // Initialize maximum index
        let maxIndex = 0;

        // Iterate through each index of the array
        for (let i = 0; i < nums.length; i++) {
            /* If the current index 
               is greater than the 
               maximum reachable index
               it means we cannot move 
               forward and should 
               return false */
            if (i > maxIndex) {
                return false;
            }

            /* Update the maximum index that can be 
               reached by comparing
               the current maxIndex with the sum 
               of the current index and
               the maximum jump from that index */
            maxIndex = Math.max(maxIndex, i + nums[i]);
        }

        /* If we complete the 
           loop, it means we 
           can reach the 
           last index */
        return true;
    }
}

// Example usage
const nums = [4, 3, 7, 1, 2];

console.log("Array representing maximum jump from each index: " + nums.join(" "));

const solution = new Solution();
const ans = solution.canJump(nums);

if (ans) {
    console.log("It is possible to reach the last index.");
} else {
    console.log("It is not possible to reach the last index.");
}


// Complexity Analysis
// Time Complexity: O(N) where N is the length of the array. We iterate through the input array exactly once and at each element perform constant time operations.
// Space Complexity: O(1) no extra space used.