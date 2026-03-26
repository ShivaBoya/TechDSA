// Best time to buy and sell stock with transaction fees
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array arr where arr[i] represents the price of a given stock on the ith day. Additionally, you are given an integer fee representing a transaction fee for each trade. The task is to determine the maximum profit you can achieve such that you need to pay a transaction fee for each buy and sell transaction. The Transaction Fee is applied when you sell a stock.

// You may complete as many transactions. You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before buying again).


// Examples:
// Input: arr = [1, 3, 4, 0, 2], fee = 1

// Output: 3

// Explanation: Buy at day 1, sell at day 3, then, buy at day 4, sell at day 5.

// Profit calculation: ((4 - 1) - 1) + ((2 - 0) - 1) = 2 + 1 = 3.

// Input: arr = [1, 3, 2, 8, 4, 9], fee = 2

// Output: 8

// Explanation: Buy at day 1 (price = 1), sell at day 4 (price = 8), then Buy at day 5 (price = 4), sell at day 6 (price = 9),

// Profit calculation: ((9 - 4) - 2) + ((8 - 1) - 2)= 8.

// Input: arr = [10, 3, 7, 5, 1, 3], fee = 3

// Output:
// 2
// 1
// 0
// 3

// Submit
// Constraints:
// 1 <= n<= 105
// 0 <= arr[i] ,fee<= 104

// Similar Problems

// Hint 1
// "We use DP to track two states: hold → Maximum profit when holding a stock. not_hold → Maximum profit when not holding a stock."

// Hint 2
// If we hold a stock on day i, we either Keep holding it or Buy it today. If we do not hold a stock on day i, we either Keep not holding or Sell it today and pay the transaction fee




//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20with%20transaction%20fees/--C7htQHT

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(ind, buy, fee){
    //Base case
    if(buy == 0){
        op1 = 0 + f(ind + 1, 0, fee)
        op2 = -arr[ind] + f(ind + 1, 1, fee)
    }
    if(buy == 1){
        op1 = 0 + f(ind + 1, 1, fee)
        op2 = arr[ind] - fee + f(ind + 1, 0, fee)
    }
           
}


/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(ind, buy, fee){
    //Base case
    if(buy == 0){
        op1 = 0 + f(ind + 1, 0, fee)
        op2 = -arr[ind] + f(ind + 1, 1, fee)
    }
    if(buy == 1){
        op1 = 0 + f(ind + 1, 1, fee)
        op2 = arr[ind]  - fee + f(ind + 1, 0, fee)
    }
    return max(op1, op2)    
}


class Solution {
    // Function to find the maximum profit earned using recursion
    func(ind, buy, fee, n, arr) {
        // Base case 
        if (ind === n) {
            return 0;
        }

        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, fee, n, arr), (-1)*arr[ind] + this.func(ind + 1, 1, fee, n, arr));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, fee, n, arr), arr[ind]-fee + this.func(ind + 1, 0, fee, n, arr));
        }

        // Return the calculated profit
        return profit;
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n, fee) {
        if (n === 0) 
            return 0;

        let ans = this.func(0, 0, fee, n, arr);
        
        // Return the maximum profit
        return ans;
    }
}

function main() {
    const n = 8;
    const arr = [3, 3, 5, 0, 0, 3, 1, 4];
    const fee = 1;
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n, fee));
}

main();


// Time Complexity: O(2(N)), where N is the number of row. As, for each index, ther are two possible options.

// Space Complexity:O(N), at maximum the depth of the recursive stack can go upto N.





//Memoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20with%20transaction%20fees/-riD2hCDn


class Solution {
    // Function to find maximum profit earned using memoization
    func(ind, buy, fee, n, arr, dp) {
        // Base case 
        if (ind === n) {
            return 0;
        }
        /* If the result for this state has 
        already been calculated, return it*/
        if (dp[ind][buy] !== -1) {
            return dp[ind][buy];
        }
        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, fee, n, arr, dp), (-1)*arr[ind] + this.func(ind + 1, 1, fee, n, arr, dp));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, fee, n, arr, dp), arr[ind]-fee + this.func(ind + 1, 0, fee, n, arr, dp));
        }

        /* Store the value in dp array and
        return the calculated profit */
        dp[ind][buy] = profit;
        return dp[ind][buy];
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n, fee) {
        if (n === 0) 
            return 0;
            
        // Initialize a DP table to memoize results
        const dp = new Array(n).fill(null).map(() =>
            new Array(2).fill(-1)
        );

        let ans = this.func(0, 0, fee, n, arr, dp);
        
        // Return the maximum profit
        return ans;
    }
}
    const n = 8;
    const arr = [3, 3, 5, 0, 0, 3, 1, 4];
    const fee = 1;
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n, fee));



// Complexity Analysis: 
// Time Complexity: O(N*2), There are N*2 states therefore at max ‘N*2’ new problems will be solved.

// Space Complexity:O(N*2) + O(N), As we are using a recursion stack space(O(N)) and a 2D array ( O(N*2)).







//Tabulation
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20with%20transaction%20fees/-XQlTF9fm
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20with%20transaction%20fees/-_6tFBq2n

class Solution {
    // Function to find the maximum profit using tabulation
    func(arr, n, fee) {
        /* Declaring a 2D DP array of size
        [n+1][2] initialized to 0*/
        let dp = new Array(n + 1).fill().map(() => new Array(2).fill(0));

        /* Base case: dp array is already 
        initialized to 0, covering the base case.*/

        // Iterate backwards through the prices array
        for (let ind = n - 1; ind >= 0; ind--) {
            
            // buy can be 0 (buying) or 1 (selling)
            for (let buy = 0; buy <= 1; buy++) {
                // We can buy the stock
                if (buy === 0) { 
                    dp[ind][buy] = Math.max(0 + dp[ind + 1][0],(-1)*arr[ind] + dp[ind + 1][1]);
                }
                // We can sell the stock
                if (buy === 1) { 
                    dp[ind][buy] = Math.max(0 + dp[ind + 1][1],arr[ind]-fee + dp[ind + 1][0]);
                }
            }
        }

        /* The result is stored in dp[0][0] which
        represents maximum profit after the final transaction.*/
        return dp[0][0];
    }

    // Function to find the maximum profit
    stockBuySell(arr, n, fee) {
        
        // Return the answer
        return this.func(arr, n, fee);
    }
}

let prices = [3, 3, 5, 0, 0, 3, 1, 4];
let n = prices.length;
let fee = 1;

// Create an instance of the Solution class
let sol = new Solution();

// Call the function and print the result
console.log("The maximum profit that can be generated is " + sol.stockBuySell(prices, n, fee));



// Complexity Analysis: 
// Time Complexity: O(N*2), As, here are three nested loops that account for O(N*2) complexity.

// Space Complexity:O(N*2), As a 2D array of size N*2 is used.




//Speed Optimaoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20with%20transaction%20fees/-B92vpIQT


class Solution {
    /* Function to find our maximum 
    profit using space optimization*/
    func(arr, n, fee) {
        /* Create arrays 'ahead' and 'cur', 
        each initialized with two zeros*/
        let ahead = [0, 0];
        let cur = [0, 0];
    
        // Base condition: Initialize 'ahead' with zeros
        ahead[0] = ahead[1] = 0;

        // Iterate backwards through the prices array
        for (let ind = n - 1; ind >= 0; ind--) {
            
            // buy can be 0 (buying) or 1 (selling)
            for (let buy = 0; buy <= 1; buy++) {

                // We can buy the stock
                if (buy === 0) {
                    cur[buy] = Math.max(0 + ahead[0],-arr[ind] + ahead[1]);
                }
                // We can sell the stock
                if (buy == 1) {
                    cur[buy] = Math.max(0 + ahead[1],arr[ind]-fee + ahead[0]);
                }
            }
            /* Update the ahead state with the 
            current state for the next iteration*/
            ahead = cur;
        }

        // Return the maximum profit 
        return cur[0];
    }

    // Function to find out maximum profit
    stockBuySell(arr, n, fee) {
        // Return the answer
        return this.func(arr, n, fee);
    }
}
let prices = [3, 3, 5, 0, 0, 3, 1, 4];
let n = prices.length;
let fee = 1;

// Create an instance of the Solution class
let sol = new Solution();

// Call the function and print the result
console.log("The maximum profit that can be generated is " + sol.stockBuySell(prices, n, fee));




// Complexity Analysis: 
// Time Complexity: O(N*2), As, here are three nested loops that account for O(N*2) complexity.

// Space Complexity:O(1), As we are using two external arrays of size ‘2.