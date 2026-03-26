// Best time to buy and sell stock
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array arr of n integers, where arr[i] represents price of the stock on the ith day. Determine the maximum profit achievable by buying and selling the stock at most once. 



// The stock should be purchased before selling it, and both actions cannot occur on the same day.


// Examples:
// Input: arr = [10, 7, 5, 8, 11, 9]

// Output: 6

// Explanation: Buy on day 3 (price = 5) and sell on day 5 (price = 11), profit = 11 - 5 = 6.

// Input: arr = [5, 4, 3, 2, 1]

// Output: 0

// Explanation: In this case, no transactions are made. Therefore, the maximum profit remains 0.

// Input: arr = [3, 8, 1, 4, 6, 2]

// Output:
// 7
// 5
// 3
// 6

// Submit
// Constraints:
// 1 <= n<= 105
// 0 <= arr[i] <= 106

// Similar Problems

// Hint 1
// A naive brute-force approach would check all pairs (buy, sell), iterating over all possible purchase and sale days, resulting in an O(n²) time complexity.

// Hint 2
// "A more optimal O(n) solution involves a single traversal with two variables: min_price: Tracks the lowest price seen so far. max_profit: Tracks the highest profit achievable at each step."

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock/-5iRlxS1Y



class Solution {
    // Function to calculate the maximum profit earned
    stockBuySell(arr, n) {
        let maxProfit = 0;
        // Initialize mini to the first element of arr
        let mini = arr[0];

        // Traverse through the array
        for (let i = 1; i < n; i++) {
            // Calculate current profit
            let curProfit = arr[i] - mini;
            
            // Update maxProfit if curProfit is larger
            maxProfit = Math.max(maxProfit, curProfit);
            
            // Update mini to minimum value encountered so far
            mini = Math.min(mini, arr[i]);
        }
        // Return the maximum profit
        return maxProfit;
    }
}

function main() {
    const Arr = [7, 1, 5, 3, 6, 4];
    const n = 6;

    // Create an instance of Solution class
    const sol = new Solution();

    // Call stockBuySell function and print the result
    console.log("The maximum profit by selling the stock is", sol.stockBuySell(Arr, n));
}

main();


// Complexity Analysis:
// Time Complexity:O(N), As the whole array is being traversed only once.

// Space Complexity:O(1), As no extra space is being used.
