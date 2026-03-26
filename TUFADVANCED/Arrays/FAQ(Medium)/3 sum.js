// 3 Sum
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums. Return all triplets such that:

// i != j, i != k, and j != k
// nums[i] + nums[j] + nums[k] == 0.


// Notice that the solution set must not contain duplicate triplets. One element can be a part of multiple triplets. The output and the triplets can be returned in any order.


// Examples:
// Input: nums = [2, -2, 0, 3, -3, 5]

// Output: [[-2, 0, 2], [-3, -2, 5], [-3, 0, 3]]

// Explanation: nums[1] + nums[2] + nums[0] = 0

// nums[4] + nums[1] + nums[5] = 0

// nums[4] + nums[2] + nums[3] = 0

// Input: nums = [2, -1, -1, 3, -1]

// Output: [[-1, -1, 2]]

// Explanation: nums[1] + nums[2] + nums[0] = 0

// Note that we have used two -1s as they are separate elements with different indexes

// But we have not used the -1 at index 4 as that would create a duplicate triplet

// Input: nums = [8, -6, 5, 4]

// (Give answer with the output and triplets sorted in ascending order)

// Output:
// []
// [[]]
// [-6, 5, 4]
// [[8, 5, 4]]

// Submit
// Constraints:
// 1 <= nums.length <= 3000
// -104 <= nums[i] <= 104

// Similar Problems

// Hint 1
// Begin by sorting the input array to simplify the process of finding triplets and managing duplicates. Sorting ensures that duplicates are adjacent and allows the use of a two-pointer technique.

// Hint 2
// Iterate through the array, fixing one element at a time. For each fixed element, look for a pair of numbers in the remaining array that sum to the negative of the fixed element. Use two pointers, one starting from the next

class Solution {
    // Function to find triplets having sum equals to target
    threeSum(nums) {
        // Set to store unique triplets
        let tripletSet = new Set();

        let n = nums.length;

        // Check all possible triplets
        for (let i = 0; i < n - 2; i++) {
            for (let j = i + 1; j < n - 1; j++) {
                for (let k = j + 1; k < n; k++) {
                    if (nums[i] + nums[j] + nums[k] === 0) {
                        // Found a triplet that sums up to target
                        let temp = [nums[i], nums[j], nums[k]];
                        
                        /* Sort the triplet to ensure
                        uniqueness when storing in set*/
                        temp.sort((a, b) => a - b);
                        tripletSet.add(temp.join(','));
                    }
                }
            }
        }

        // Convert set to array of arrays (unique triplets)
        let ans = Array.from(tripletSet).map(triplet => triplet.split(',').map(num => parseInt(num)));

        // Return the ans
        return ans;
    }
}

// Main function to test the solution
let nums = [-1, 0, 1, 2, -1, -4];

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.threeSum(nums);

// Print the result
ans.forEach(triplet => {
    console.log(`[${triplet.join(', ')}]`);
});


// Approach 
// Declare a set to store unique triplets that sum up to zero.
// Use three nested loops to consider every possible triplet in the array:
// Outer loop i runs from 0 to n-3.
// Middle loop j runs from i+1 to n-2.
// Inner loop k runs from j+1 to n-1.
// For each triplet (nums[i], nums[j], nums[k]), check if their sum equals zero.
// If yes, sort the triplet to maintain a consistent order and insert it into the set to avoid duplicates.
// After processing all triplets, convert the set into a vector and return it as the final result.

// Complexity Analyis
// Time Complexity: O(N3 x log(no. of unique triplets)), where N is size of the array. Using 3 nested loops & inserting triplets into the set takes O(log(no. of unique triplets)) time complexity. But we are not considering the time complexity of sorting as we are just sorting 3 elements every time.

// Space Complexity: O(2 x no. of the unique triplets) for using a set data structure and a list to store the triplets.