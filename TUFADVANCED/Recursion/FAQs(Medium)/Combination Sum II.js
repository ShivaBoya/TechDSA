// Combination Sum II
// 100
// Medium
// Companies
// Hint
// IFQ
// Given collection of candidate numbers (candidates) and a integer target.Find all unique combinations in candidates where the sum is equal to the target.There can only be one usage of each number in the candidates combination and return the answer in sorted order.



// e.g : The combination [1, 1, 2] and [1, 2, 1] are not unique.


// Examples:
// Input : candidates = [2, 1, 2, 7, 6, 1, 5] , target = 8

// Output : [ [1, 1, 6] , [1, 2, 5] , [1, 7] , [2, 6] ]

// Explanation : The combinations sum up to target are

// 1 + 1 + 6 => 8.

// 1 + 2 + 5 => 8.

// 1 + 7 => 8.

// 2 + 6 => 8.

// Input : candidates = [2, 5, 2, 1, 2] , target = 5

// Output : [ [1, 2, 2] , [5] ]

// Explanation : The combinations sum up to target are

// 1 + 2 + 2 => 5.

// 5 => 5.

// Input : candidates = [2, 1, 2] , target = 5

// Output:
// [ [2, 1, 2] ]
// [ [1, 2, 2] ]
// [ [1, 1, 1, 1, 1] ]
// [ [2, 1, 1, 1] ]

// Submit
// Constraints:
// 1 <= candidates.length <= 100
// 1 <= candidates[i] <= 50
// 1 <= target <= 30

// Similar Problems

// Hint 1
// Use recursion to explore all possible combinations. Stop when the target becomes zero (a valid combination is found) or when the target becomes negative (discard the branch).

// Hint 2
// "Sort the input array candidates to handle duplicates easily. Skip duplicates during recursion: If candidates[i]==candidates[i-1] and i>start, skip the current element.


https://static.takeuforward.org/premium/Recursion/FAQs%20Medium/Combination%20Sum%20II/-olMVDz-x



class Solution {
    constructor() {
        this.ans = [];
    }

    func(ind, sum, nums, candidates) {
        // If the sum is zero, add the current combination to the result
        if (sum === 0) {
            this.ans.push([...nums]);
            return;
        }

        // If the sum is negative or we have exhausted the candidates, return
        if (sum < 0 || ind === candidates.length) return;

        // Include the current candidate
        nums.push(candidates[ind]);

        // Recursively call with updated sum and next index
        this.func(ind + 1, sum - candidates[ind], nums, candidates);

        // Backtrack by removing the last added candidate
        nums.pop();

        // Skip duplicates: if not picking the current candidate, 
        // ensure the next candidate is different
        for (let i = ind + 1; i < candidates.length; i++) {
            if (candidates[i] !== candidates[ind]) {
                this.func(i, sum, nums, candidates);
                break;
            }
        }
    }

    combinationSum2(candidates, target) {
        candidates.sort((a, b) => a - b); // Sort candidates to handle duplicates
        this.ans = [];
        this.func(0, target, [], candidates);
        return this.ans;
    }
}

// Main method for testing the Solution class
const sol = new Solution();
const candidates = [10, 1, 2, 7, 6, 1, 5];
const target = 8;
const result = sol.combinationSum2(candidates, target);

console.log("Combinations are: ");
result.forEach(combination => {
    console.log(combination);
});




// Complexity Analysis
// Time Complexity: O(2^N * N), where n is the number of coins. This accounts for exploring all subsets of coins.

// Space Complexity: O(N), due to the recursion stack depth and storage for the current combination.