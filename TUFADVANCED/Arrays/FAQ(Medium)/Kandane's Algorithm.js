// Kadane's Algorithm
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums, find the subarray with the largest sum and return the sum of the elements present in that subarray.



// A subarray is a contiguous non-empty sequence of elements within an array.


// Examples:
// Input: nums = [2, 3, 5, -2, 7, -4]

// Output: 15

// Explanation: The subarray from index 0 to index 4 has the largest sum = 15

// Input: nums = [-2, -3, -7, -2, -10, -4]

// Output: -2

// Explanation: The element on index 0 or index 3 make up the largest sum when taken as a subarray

// Input: nums = [-1, 2, 3, -1, 2, -6, 5]

// Output:
// 5
// 7
// 8
// 6

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104

// Hint 1
// "Maintain two variables: currentMax: Tracks the maximum sum ending at the current index. globalMax: Stores the maximum sum seen so far."

// Hint 2
// If adding the current element decreases the sum, start a new subarray from the current element. This happens when the previous sum becomes negative

class Solution {
    // Function to find maximum sum of subarrays
    maxSubArray(nums) {
        
        /* Initialize maximum sum with
        the smallest possible integer*/
        let maxi = -Infinity;

        // Iterate over each starting index of subarrays
        for (let i = 0; i < nums.length; i++) {
            
            /* Iterate over each ending index
            of subarrays starting from i*/
            for (let j = i; j < nums.length; j++) {
                
                /* Variable to store the sum
                of the current subarray*/
                let sum = 0;

                // Calculate the sum of subarray nums[i...j]
                for (let k = i; k <= j; k++) {
                    sum += nums[k];
                }

                /* Update maxi with the maximum of its current
                value and the sum of the current subarray*/
                maxi = Math.max(maxi, sum);
                
            }
        }

        // Return the maximum subarray sum found
        return maxi;
    }
}

// Main function to test the Solution class
function main() {
    let arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

    // Create an instance of Solution class
    let sol = new Solution();

    let maxSum = sol.maxSubArray(arr);

    // Print the max subarray sum
    console.log("The maximum subarray sum is: " + maxSum);
}

main();


// Approach 
// Iterate in the array lets say i, this variable will select every possible starting index of the subarray. The possible starting indices can vary from index 0 to index n-1(n = size of the array).
// Inside the loop, run another loop(say j) that will signify the ending index of the subarray. For every subarray starting from the index i, the possible ending index can vary from index i to n-1(n = size of the array).
// After that for each subarray starting from index i and ending at index j, iterate again to calculate the sum of all the elements(of that particular subarray). Use a max variable to store the maximum sum so far and finally, return the max variable.


// Complexity Analysis 
// Time Complexity: O(N3), where N is the size of the array. Using three nested loops, each running approximately N times.

// Space Complexity: O(1) no extra space used.

