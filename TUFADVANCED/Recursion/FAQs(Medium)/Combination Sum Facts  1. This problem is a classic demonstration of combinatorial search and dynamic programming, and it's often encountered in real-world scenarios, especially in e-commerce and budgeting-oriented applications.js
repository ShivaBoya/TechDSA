// Combination Sum
// 100
// Medium
// Companies
// Hint
// IFQ
// Provided with a goal integer target and an array of unique integer candidates, provide a list of all possible combinations of candidates in which the selected numbers add up to the target. The combinations can be returned in any order.



// A candidate may be selected from the pool an infinite number of times. There are two distinct combinations if the frequency of at least one of the selected figures differs.



// The test cases are created so that, for the given input, there are fewer than 150 possible combinations that add up to the target.

// If there is no possible subsequences then return empty vector.


// Examples:
// Input : candidates = [2, 3, 5, 4] , target = 7

// Output : [ [2, 2, 3] , [3, 4] , [5, 2] ]

// Explanation :

// 2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times.

// 5 and 2 are candidates, and 5 + 2 = 7.

// 3 and 4 are candidates, and 3 + 4 = 7.

// There are total three combinations.

// Input : candidates = [2], target = 1

// Output : []

// Explanation : There is no way we can choose the candidates to sum up to target.

// Input : candidates = [1], target = 1

// Output:
// [ [1] ]
// [ [1], [1, 1, 1, 1], [1, 1, 1] ]
// [ [-1,1, 1] ]
// [ [2, 2, 1], [1, 1, 1, 2], [2, 3, 2] ]

// Submit
// Constraints:
// 1 <= candidates.length <= 30
// 2 <= candidates[i] <= 40
// All elements of candidates are distinct.
// 1 <= target <= 40

// Similar Problems

// Hint 1
// Use recursion to explore all combinations of numbers: Include the current number and subtract it from the target. Skip the current number and move to the next candidate.

// Hint 2
// Start each recursive call with the current index to avoid revisiting previous elements and prevent duplicate combinations.


https://static.takeuforward.org/premium/Recursion/FAQs%20Medium/Combination%20Sum/-BbH5Z96R


class Solution {
    // Recursive function to find all subsequences with the given target sum
    func(v, i, sum, v2, ans) {
        // Base case: if the sum is zero, add the current subsequence to the result
        if (sum === 0) {
            ans.push([...v2]);
            return;
        }
        
        // Base case: if the sum becomes negative or no elements are left
        if (sum < 0 || i < 0) {
            return;
        }

        // Exclude the current element and move to the next
        this.func(v, i - 1, sum, v2, ans);
        
        // Include the current element in the subsequence
        v2.push(v[i]);
        
        // Recursively call the function with the included element
        this.func(v, i, sum - v[i], v2, ans);
        
        // Backtrack by removing the last added element
        v2.pop();
    }

    // Main function to find all unique combinations of candidates that sum to the target
    combinationSum(candidates, target) {
        const ans = [];
        const v2 = [];
        
        // Start the recursive process
        this.func(candidates, candidates.length - 1, target, v2, ans);
        
        return ans;
    }
}

// Main block to test the solution
const sol = new Solution();
const candidates = [2, 3, 6, 7];
const target = 7;
const result = sol.combinationSum(candidates, target);
console.log(result);



// Complexity Analysis
// Time Complexity: O(K*2N), where N is the number of elements, due to the exponential number of possible combinations explored in the worst case. For each subset, it may take up to K operations to process, where K is the maximum length of any subset in the result

// Space Complexity: O(K*N), where N is the maximum depth of recursion, which corresponds to the length of the combination path stored in memory.