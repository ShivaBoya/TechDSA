// Power Set Bit Manipulation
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

// Output : [ [ ] , [1] , [2] , [1, 2] ]

// Input : nums = [0]

// Output:
// [ [ ] , [0] ]
// [ [0] ]
// [ [0] , [0] ]
// [ [] ]

// Submit
// Constraints:
// 1 <= nums.length <= 10
// -10 <= nums[i] <= 10

// Hint 1
// "Use a recursive function that explores two choices at each step: (a) Include the current element in the subset. (b) Exclude the current element."

// Hint 2
// "Represent each subset as a bitmask of length n, where each bit indicates whether an element is included (1) or excluded (0). Iterate through all numbers from 0 to 2^n−1. For each number, use its binary representation to construct the corresponding subset."
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Power%20Set-dup/illustration-cq09SYQi

class Solution {
    /* Function call to get the
    Power set of given array */
    powerSet(nums) {
        
        // Variable to store size of array
        let n = nums.length;
        
        // To store the answer
        let ans = [];
        
        /* Variable to store the 
        count of total susbsets */
        let count = (1 << n);
        
        // Traverse for every value
        for (let val = 0; val < count; val++) {
            
            // To store the current subset
            let subset = [];
            
            // Traverse on n bits
            for (let i = 0; i < n; i++) {
                if (val & (1 << i)) {
                    subset.push(nums[i]);
                }
            }
            
            /* Add the current subset 
            to final answer */
            ans.push(subset);
        }
        
        // Return stored answer
        return ans;
    }
}

// Creating an instance of Solution class
const sol = new Solution();

// Function call to get the Power set of given array
const nums = [1, 2, 3];
const ans = sol.powerSet(nums);

ans.sort((a, b) => a.length - b.length);

// Output
console.log("The power set for the given array is: ");
for (let subset of ans) {
    console.log(subset.join(" "));
}


// Complexity Analysis:
// Time Complexity: O(2N*N) (where N is the size of the array) –

// The outer loop runs for count numbers of times, and count is 2N resulting in O(2N) TC.
// The inner for loop runs to check N bits, resulting in O(N) TC.
// Space Complexity: O(2N*N) – Space required to store the power set (approximately).