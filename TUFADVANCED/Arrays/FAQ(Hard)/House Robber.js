// House robber
// 100
// Medium
// Companies
// Hint
// IFQ
// A robber is targeting to rob houses from a street. Each house has security measures that alert the police when two adjacent houses are robbed. The houses are arranged in a circular manner, thus the first and last houses are adjacent to each other.



// Given an integer array money, where money[i] represents the amount of money that can be looted from the (i+1)th house. Return the maximum amount of money that the robber can loot without alerting the police.


// Examples:
// Input: money = [2, 1, 4, 9]

// Output: 10

// Explanation: [2, 1, 4, 9] The underlined houses would give the maximum loot.

// Note that we cannot loot the 1st and 4th houses together.

// Input: money = [1, 5, 2, 1, 6]

// Output: 11

// Explanation: [1, 5, 2, 1, 6] The underlined houses would give the maximum loot.

// Input: money = [9, 4, 1, 8]

// Output:
// 17
// 13
// 12
// 9

// Submit
// Constraints:
// 1 <= money.length <= 105
// 0 <= money[i] <= 1000

// Similar Problems

// Maximum Product Subarray


// Paint House

// TUF Logo

// Paint Fence

// TUF Logo

// Coin Path

// TUF Logo

// Hint 1
// "Since house 1 and house n are adjacent, we must solve the problem in two separate cases: Exclude the first house and rob from houses [1:n]. Exclude the last house and rob from houses [0:n-1]. This ensures that we never pick both the first and last houses together."

// Hint 2
// "Using dynamic programming (O(n)), we store the results in a dp[] array to avoid redundant calculations. Further optimization reduces space complexity from O(n) to O(1), by storing only the last two computed values."
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-ukZ2qHTt
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-fKLvvUt2
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-8_pyFKEV

class Solution {
    //Function to solve the problem using recursion
    func(ind, arr) {
        // Base cases
        if (ind === 0) {
            return arr[ind];
        }
        if (ind < 0) {
            return 0;
        }
        
        // Choosing the current element
        let pick = arr[ind] + this.func(ind - 2, arr);
        
        // Skipping the current element
        let nonPick = 0 + this.func(ind - 1, arr);
        
        // Return the maximum
        return Math.max(pick, nonPick);
    }
    
    houseRobber(money) {
        let n = money.length;
        let arr1 = [];
        let arr2 = [];
        
        // If array has only one element, return that
        if (n === 1) {
            return money[0];
        }
        
        for (let i = 0; i < n; i++) {
            /* Store every element in 
            arr1 except the last element*/
            if (i !== n - 1) {
                arr1.push(money[i]);
            }
            
            /* Store every element in arr2
            except the first element*/
            if (i !== 0) {
                arr2.push(money[i]);
            }
        }
        
        let ans1 = this.func(arr1.length - 1, arr1);
        let ans2 = this.func(arr2.length - 1, arr2);
        
        // Return the maximum of ans1 and ans2
        return Math.max(ans1, ans2);
    }
}

let arr = [1, 5, 1, 2, 6];

//Create an instance of Solution class
let sol = new Solution();

console.log(sol.houseRobber(arr));
