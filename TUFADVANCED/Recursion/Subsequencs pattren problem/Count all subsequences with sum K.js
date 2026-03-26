// Count all subsequences with sum K
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array nums and an integer k.Return the number of non-empty subsequences of nums such that the sum of all elements in the subsequence is equal to k.


// Examples:
// Input : nums = [4, 9, 2, 5, 1] , k = 10

// Output : 2

// Explanation : The possible subsets with sum k are [9, 1] , [4, 5, 1].

// Input : nums = [4, 2, 10, 5, 1, 3] , k = 5

// Output : 3

// Explanation : The possible subsets with sum k are [4, 1] , [2, 3] , [5].

// Input : nums = [1, 10, 4, 5] , k = 16

// Output:
// 2
// 1
// 3
// 10

// Submit
// Constraints:
// 1 <= nums.length <= 20
// 1 <= nums[i] <= 100
// 1 <= k <= 2000

// Hint 1
// Use a boolean DP array dp where dp[j] represents whether a subset with sum j can be formed.

// Hint 2
// "Recursively explore all combinations of elements: Either include the current element in the subset or skip it. If the sum equals k at any point, return True."


https://static.takeuforward.org/premium/Recursion/Subsequence%20Pattern%20Problems/Count%20all%20subsequences%20with%20sum%20K/-YsPOC_f0




class Solution {
    // Helper function to count subsequences
    // with the target sum
    func(ind, sum, nums) {
        // Base case: if sum is 0, one valid subsequence is found
        if (sum === 0) return 1;
        // Base case: if sum is negative or index exceeds array size
        if (sum < 0 || ind === nums.length) return 0;
        // Recurse by including current number or excluding it from the sum
        return this.func(ind + 1, sum - nums[ind], nums) + this.func(ind + 1, sum, nums);
    }

    // Function to start counting subsequences
    countSubseqenceWithTargetSum(nums, target) {
        return this.func(0, target, nums);
    }
}

// Main function to test the solution
const sol = new Solution();
const nums = [1, 2, 3, 4, 5];
const target = 5;
console.log(`Number of subsequences with target sum ${target}: ${sol.countSubsequenceWithTargetSum(nums, target)}`);




// Complexity Analysis
// Time Complexity of the recursive approach is O(2^N), where n is the number of elements in the array. This is because each element has two choices (to include or exclude), leading to an exponential number of possible subsets.

// Space Complexity is O(N), where n is the maximum depth of the recursion stack. This depth corresponds to the number of elements in the array being considered at any given time.