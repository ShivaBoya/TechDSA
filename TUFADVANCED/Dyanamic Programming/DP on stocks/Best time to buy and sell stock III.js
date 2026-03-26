// Best time to buy and sell stock III
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array, arr, of n integers, where arr[i] represents the price of the stock on an ith day, determine the maximum profit achievable by completing at most two transactions in total.



// Holding at most one share of the stock at any time is allowed, meaning buying and selling the stock twice is permitted, but the stock must be sold before buying it again. Buying and selling the stock on the same day is allowed.


// Examples:
// Input: arr = [4, 2, 7, 1, 11, 5]

// Output: 15

// Explanation: Buy on day 2 (price = 2) and sell on day 3 (price = 7), profit = 7 - 2 = 5. Then buy on day 4 (price = 1) and sell on day 5 (price = 11), profit = 11 - 1 = 10. Total profit is 5 + 10 = 15.

// Input: arr = [1, 3, 2, 8, 4, 9]

// Output: 12

// Explanation: Buy on day 1 (price = 1) and sell on day 4 (price = 8), profit = 8 - 1 = 7. Then buy on day 5 (price = 4) and sell on day 6 (price = 9), profit = 9 - 4 = 5. Total profit is 7 + 5 = 12.

// Input: arr = [5, 7, 2, 10, 6, 9]

// Output:
// 8
// 13
// 11
// 10

// Submit
// Constraints:
// 1 <= n<= 105
// 0 <= arr[i] <= 106

// Similar Problems

// Hint 1
// "We define four states: first_buy → The maximum profit after the first buy. first_sell → The maximum profit after the first sell. second_buy → The maximum profit after the second buy. second_sell → The maximum profit after the second sell."

// Hint 2
// "For each day's stock price arr[i], update the states as follows: first_buy = max(first_buy, -arr[i]). first_sell = max(first_sell, first_buy + arr[i]) second_buy = max(second_buy, first_sell - arr[i]) second_sell = max(second_sell, second_buy + arr[i])"





//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20III/-BEqI8hLV

/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(ind, buy, cap){
    //Base case
    if(buy == 0){
        op1 = 0 + f(ind + 1, 0, cap)
        op2 = -arr[ind] + f(ind + 1, 1, cap)
    }
    if(buy == 1){
        op1 = 0 + f(ind + 1, 1, cap)
        op2 = arr[ind] + f(ind + 1, 0, cap-1)
    }
           
}


/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(ind, buy, cap){
    //Base case
    if(buy == 0){
        op1 = 0 + f(ind + 1, 0, cap)
        op2 = -arr[ind] + f(ind + 1, 1, cap)
    }
    if(buy == 1){
        op1 = 0 + f(ind + 1, 1, cap)
        op2 = arr[ind] + f(ind + 1, 0, cap-1)
    }
    return max(op1, op2)    
}



class Solution {
    // Function to find the maximum profit earned using recursion
    func(ind, buy, cap, n, arr) {
        // Base case 
        if (ind === n || cap === 0) {
            return 0;
        }

        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, cap, n, arr), (-1)*arr[ind] + this.func(ind + 1, 1, cap, n, arr));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, cap, n, arr), arr[ind] + this.func(ind + 1, 0, cap-1, n, arr));
        }

        // Return the calculated profit
        return profit;
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n) {
        if (n === 0) 
            return 0;

        let ans = this.func(0, 0, 2, n, arr);
        
        // Return the maximum profit
        return ans;
    }
}

function main() {
    const n = 8;
    const arr = [3, 3, 5, 0, 0, 3, 1, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));
}

main();


// Time Complexity: O(2(N)), where N is the number of row. As, for each index, ther are two possible options.

// Space Complexity:O(N), at maximum the depth of the recursive stack can go upto N.



//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20III/-nQAyiaLP



class Solution {
    // Function to find maximum profit earned using memoization
    func(ind, buy, cap, n, arr, dp) {
        // Base case 
        if (ind === n || cap === 0) {
            return 0;
        }
        /* If the result for this state has 
        already been calculated, return it*/
        if (dp[ind][buy][cap] !== -1) {
            return dp[ind][buy][cap];
        }
        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, cap, n, arr, dp), (-1)*arr[ind] + this.func(ind + 1, 1, cap, n, arr, dp));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, cap, n, arr, dp), arr[ind] + this.func(ind + 1, 0, cap-1, n, arr, dp));
        }

        /* Store the value in dp array and
        return the calculated profit */
        dp[ind][buy][cap] = profit;
        return dp[ind][buy][cap];
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n) {
        if (n === 0) 
            return 0;
            
        // Initialize a DP table to memoize results
        const dp = new Array(n).fill(null).map(() =>
            new Array(2).fill(null).map(() =>
                new Array(3).fill(-1)
            )
        );

        let ans = this.func(0, 0, 2, n, arr, dp);
        
        // Return the maximum profit
        return ans;
    }
}
    const n = 8;
    const arr = [3, 3, 5, 0, 0, 3, 1, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));


    class Solution {
    // Function to find maximum profit earned using memoization
    func(ind, buy, cap, n, arr, dp) {
        // Base case 
        if (ind === n || cap === 0) {
            return 0;
        }
        /* If the result for this state has 
        already been calculated, return it*/
        if (dp[ind][buy][cap] !== -1) {
            return dp[ind][buy][cap];
        }
        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, cap, n, arr, dp), (-1)*arr[ind] + this.func(ind + 1, 1, cap, n, arr, dp));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, cap, n, arr, dp), arr[ind] + this.func(ind + 1, 0, cap-1, n, arr, dp));
        }

        /* Store the value in dp array and
        return the calculated profit */
        dp[ind][buy][cap] = profit;
        return dp[ind][buy][cap];
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n) {
        if (n === 0) 
            return 0;
            
        // Initialize a DP table to memoize results
        const dp = new Array(n).fill(null).map(() =>
            new Array(2).fill(null).map(() =>
                new Array(3).fill(-1)
            )
        );

        let ans = this.func(0, 0, 2, n, arr, dp);
        
        // Return the maximum profit
        return ans;
    }
}
    const n = 8;
    const arr = [3, 3, 5, 0, 0, 3, 1, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));


class Solution {
    // Function to find maximum profit earned using memoization
    func(ind, buy, cap, n, arr, dp) {
        // Base case 
        if (ind === n || cap === 0) {
            return 0;
        }
        /* If the result for this state has 
        already been calculated, return it*/
        if (dp[ind][buy][cap] !== -1) {
            return dp[ind][buy][cap];
        }
        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, cap, n, arr, dp), (-1)*arr[ind] + this.func(ind + 1, 1, cap, n, arr, dp));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, cap, n, arr, dp), arr[ind] + this.func(ind + 1, 0, cap-1, n, arr, dp));
        }

        /* Store the value in dp array and
        return the calculated profit */
        dp[ind][buy][cap] = profit;
        return dp[ind][buy][cap];
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n) {
        if (n === 0) 
            return 0;
            
        // Initialize a DP table to memoize results
        const dp = new Array(n).fill(null).map(() =>
            new Array(2).fill(null).map(() =>
                new Array(3).fill(-1)
            )
        );

        let ans = this.func(0, 0, 2, n, arr, dp);
        
        // Return the maximum profit
        return ans;
    }
}
    const n = 8;
    const arr = [3, 3, 5, 0, 0, 3, 1, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));



// Complexity Analysis: 
// Time Complexity: O(N*2*3), There are N*2*3 states therefore at max ‘N*2*3’ new problems will be solved.

// Space Complexity:O(N*2*3) + O(N), As we are using a recursion stack space(O(N)) and a 3D array ( O(N*2*3)).








//Tabulatio

class Solution {
    // Function to find the maximum profit using tabulation
    func(arr, n) {
        /* Declaring a 3D DP array of size
        [n+1][2][3] initialized to 0*/
        let dp = new Array(n + 1).fill().map(() => new Array(2).fill().map(() => new Array(3).fill(0)));

        /* Base case: dp array is already 
        initialized to 0, covering the base case.*/

        // Iterate backwards through the prices array
        for (let ind = n - 1; ind >= 0; ind--) {
            // buy can be 0 (buying) or 1 (selling)
            
            for (let buy = 0; buy <= 1; buy++) {
                
                /* cap represents the number of 
                transactions completed (can be 1 or 2)*/
                for (let cap = 1; cap <= 2; cap++) {
                    // We can buy the stock
                    if (buy === 0) { 
                        dp[ind][buy][cap] = Math.max(0 + dp[ind + 1][0][cap],
                                                     (-1)*arr[ind] + dp[ind + 1][1][cap]);
                    }
                    // We can sell the stock
                    if (buy === 1) { 
                        dp[ind][buy][cap] = Math.max(0 + dp[ind + 1][1][cap],
                                                     arr[ind] + dp[ind + 1][0][cap - 1]);
                    }
                }
            }
        }

        /* The result is stored in dp[0][0][2] which
        represents maximum profit after the final transaction.*/
        return dp[0][0][2];
    }

    // Function to find the maximum profit
    stockBuySell(arr, n) {
        
        // Return the answer
        return this.func(arr, n);
    }
}

let prices = [3, 3, 5, 0, 0, 3, 1, 4];
let n = prices.length;

// Create an instance of the Solution class
let sol = new Solution();

// Call the function and print the result
console.log("The maximum profit that can be generated is " + sol.stockBuySell(prices, n));


// Complexity Analysis: 
// Time Complexity: O(N*2*3), As, here are three nested loops that account for O(N*2*3) complexity.

// Space Complexity:O(N*2*3), As a 3D array of size N*2*3 is used.



//Speed Optimoization


https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20III/-mhmdLVKQ


class Solution {
    /* Function to find our maximum 
    profit using space optimization*/
    func(arr, n) {
        /* Create two 2D arrays to store profit information,
        one for current state and one for the ahead state.*/
        let ahead = Array.from({ length: 2 }, () => Array(3).fill(0));
        let cur = Array.from({ length: 2 }, () => Array(3).fill(0));

        // Iterate backwards through the prices array
        for (let ind = n - 1; ind >= 0; ind--) {
            
            // buy can be 0 (buying) or 1 (selling)
            for (let buy = 0; buy <= 1; buy++) {
                
                /* cap represents the number of 
                transactions completed (can be 1 or 2)*/
                for (let cap = 1; cap <= 2; cap++) {
                    // We can buy the stock
                    if (buy === 0) {
                        cur[buy][cap] = Math.max(0 + ahead[0][cap],
                                                 -arr[ind] + ahead[1][cap]);
                    }
                    // We can sell the stock
                    if (buy == 1) {
                        cur[buy][cap] = Math.max(0 + ahead[1][cap],
                                                 arr[ind] + ahead[0][cap - 1]);
                    }
                }
            }
            /* Update the ahead state with the 
            current state for the next iteration*/
            ahead = cur;
        }

        /* Return the maximum profit after completing
        2 transactions starting from index 0*/
        return ahead[0][2];
    }

    // Function to find out maximum profit
    stockBuySell(arr, n) {
        // Return the answer
        return this.func(arr, n);
    }
}
let prices = [3, 3, 5, 0, 0, 3, 1, 4];
let n = prices.length;

// Create an instance of the Solution class
let sol = new Solution();

// Call the function and print the result
console.log("The maximum profit that can be generated is " + sol.stockBuySell(prices, n));


// Complexity Analysis: 
// Time Complexity: O(N*2*3), As, here are three nested loops that account for O(N*2*3) complexity.

// Space Complexity:O(1), As we are using two external arrays of size ‘2*3’.
