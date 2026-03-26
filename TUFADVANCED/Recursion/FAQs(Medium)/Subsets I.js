// Subsets I
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array nums of n integers.Return sum of all subsets of the array nums.



// Output can be printed in any order.


// Examples:
// Input : nums = [2, 3]

// Output : [0, 2, 3, 5]

// Explanation :

// When no elements is taken then Sum = 0.

// When only 2 is taken then Sum = 2.

// When only 3 is taken then Sum = 3.

// When element 2 and 3 are taken then sum = 2+3 = 5.

// Input : nums = [5, 2, 1]

// Output : [0, 1, 2, 3, 5, 6, 7, 8]

// Explanation :

// When no elements is taken then Sum = 0.

// When only 5 is taken then Sum = 5.

// When only 2 is taken then Sum = 2.

// When only 1 is taken then Sum = 1.

// When element 2 and 1 are taken then sum = 2+1 = 3.

// Input : nums = [1]

// Output:
// [0, 1]
// [0, 1, 2]
// [0, 1, 1, 2]
// [0, -1, 1, 2]

// Submit
// Constraints:
// 1 <= n <= 15
// 0 <= nums[i] <= 104

// Similar Problems

// Hint 1
// "Each element in nums contributes to exactly half of the subsets because every element either appears or doesn't appear in any given subset. For an element x in nums, it contributes x×2^n−1 to the total sum, where n is the size of the array."

// Hint 2
// Generate all subsets of nums and compute their sums individually.




class Solution {
    subsetSums(nums) {
        function func(ind, sum, nums, ans) {
            // Base case: if index reaches the end of the nums array
            if (ind === nums.length) {
                // Add the current sum to the ans array
                ans.push(sum);
                return;
            }
            // Recursively include the current element in the sum
            func(ind + 1, sum + nums[ind], nums, ans);
            // Recursively exclude the current element from the sum
            func(ind + 1, sum, nums, ans);
        }
        
        let ans = [];
        // Start the recursion with index 0 and initial sum 0
        func(0, 0, nums, ans);
        return ans;
    }
}

// Example usage
const solution = new Solution();
const nums = [1, 2, 3];
const result = solution.subsetSums(nums);
console.log("Subset sums are:", result);




// Complexity Analysis
// Time Complexity: O(2N), where N is the size of the given array.
// Each element has two possibilities (include or exclude), resulting in 2N combinations.

// Space Complexity: O(N)
// The recursion stack space will take O(N). Note that if you consider the space used to return the output that the space complexity can go up to O(2N).