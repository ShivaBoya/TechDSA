// Power Set
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of integers nums of unique elements. Return all possible subsets (power set) of the array.



// Do not include the duplicates in the answer.


// Examples:
// Input : nums = [1, 2, 3]

// Output : [ [ ] , [1] , [2] , [1, 2] , [3] , [1, 3] , [2, 3] , [1, 2 ,3] ]

// Input : nums = [1, 2]

// Output : [ [ ] , [1] , [2] , [1,2] ]

// Input : nums = [0]

// Output:
// [ [ ] , [0] ]
// [ [0] ]
// [ [ ] ]
// []

// Submit
// Constraints:
// 1 <= nums.length <= 10
// -10 <= nums[i] <= 10

// Similar Problems

// Hint 1
// Use recursion to build subsets by deciding for each element whether to include it in the current subset.

// Hint 2
// "At each recursive step: Add the current subset to the result. Recursively add subsets including the next element."



https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Power%20Set/Image_1-FLkAnGvD




class Solution {
    // Helper function to generate all subsets
    backtrack(index, n, nums, current, ans) {
        // Base case: if the index reaches the length of the array,
        // add the current subset to the answer list
        if (index === n) {
            ans.push([...current]);  // Add a copy of the current list
            return;
        }

        // Recursive case: Exclude the current element and move to the next element
        this.backtrack(index + 1, n, nums, current, ans);

        // Include the current element in the subset and move to the next element
        current.push(nums[index]);
        this.backtrack(index + 1, n, nums, current, ans);

        // Backtrack: remove the last added element to explore other subsets
        current.pop();
    }

    // Main function to generate the power set of the given array
    powerSet(nums) {
        const ans = [];  // List to store all subsets
        const current = [];  // Temporary list to store the current subset
        this.backtrack(0, nums.length, nums, current, ans);  // Start the recursive process
        return ans;  // Return the list of all subsets
    }
}

// Main method to test the code
const sol = new Solution();
const nums = [1, 2, 3];
console.log(sol.powerSet(nums));  
// Expected output: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]



// Time Complexity
// Time Complexity O(2^N): Each element in the array has two choices: either to be included in a subset or not, leading to 2^n possible subsets.

// Space Complexity O(N * 2^N): We generate 2^n subsets, and each subset can have up to n elements. Additionally, the recursion stack can go up to a depth of n.