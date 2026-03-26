// Best time to buy and sell stock II
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array arr of n integers, where arr[i] represents price of the stock on the ith day. Determine the maximum profit achievable by buying and selling the stock any number of times.



// Holding at most one share of the stock at any given time is allowed, meaning buying and selling the stock can be done any number of times, but the stock must be sold before buying it again. Buying and selling the stock on the same day is permitted.


// Examples:
// Input: arr = [9, 2, 6, 4, 7, 3]

// Output: 7

// Explanation: Buy on day 2 (price = 2) and sell on day 3 (price = 6), profit = 6 - 2 = 4. Then buy on day 4 (price = 4) and sell on day 5 (price = 7), profit = 7 - 4 = 3. Total profit is 4 + 3 = 7.

// Input: arr = [2, 3, 4, 5, 6]

// Output: 4

// Explanation: Buy on day 1 (price = 2) and sell on day 5 (price = 6), profit = 6 - 2 = 4. Total profit is 4.

// Input: arr = [8, 6, 5, 4, 3]

// Output:
// 0
// 2
// 1
// 3

// Submit
// Constraints:
// 1 <= n<= 105
// 0 <= arr[i] <= 104

// Similar Problems

// Hint 1
// "Define the DP states as follows: dp[i][0] → Maximum profit on the i-th day without holding a stock. dp[i][1] → Maximum profit on the i-th day while holding a stock."

// Hint 2
// Since dp[i] only depends on dp[i-1], we can reduce space complexity from O(n) to O(1) by maintaining only two variables instead of an entire DP table.


https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20II/-26dOfv6s


/*It is pseudocode  and it is not tied to 
any specific programming  language*/



//Recursin
f(ind, buy){
    //Base case
    if(buy == 0){
        op1 = 0 + f(ind + 1, 0)
        op2 = -arr[ind] + f(ind + 1, 1)
    }
    if(buy == 1){
        op1 = 0 + f(ind + 1, 1)
        op2 = arr[ind] + f(ind + 1, 0)
    }
           
}


/*It is pseudocode  and it is not tied to 
any specific programming  language*/

f(ind, buy){
    //Base case
    if(buy == 0){
        op1 = 0 + f(ind + 1, 0)
        op2 = -arr[ind] + f(ind + 1, 1)
    }
    if(buy == 1){
        op1 = 0 + f(ind + 1, 1)
        op2 = arr[ind] + f(ind + 1, 0)
    }
    return max(op1, op2)    
}






class Solution {
    // Function to find the maximum profit earned using recursion
    func(ind, buy, n, arr) {
        // Base case 
        if (ind === n) {
            return 0;
        }

        let profit = 0;
        
        // We can buy the stock
        if (buy === 0) { 
            profit = Math.max(0 + this.func(ind + 1, 0, n, arr), (-1)*arr[ind] + this.func(ind + 1, 1, n, arr));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, n, arr), arr[ind] + this.func(ind + 1, 0, n, arr));
        }

        // Return the calculated profit
        return profit;
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n) {
        if (n === 0) 
            return 0;

        let ans = this.func(0, 0, n, arr);
        
        // Return the maximum profit
        return ans;
    }
}

function main() {
    const n = 6;
    const arr = [7, 1, 5, 3, 6, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));
}

main();
// Time Complexity: O(2(N)), where N is the number of row. As, for each index, ther are two possible options.

// Space Complexity:O(N), at maximum the depth of the recursive stack can go upto N.



//Momoization
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20II/-mkrGpryE


class Solution {
    // Function to find maximum profit earned using memoization
    func(ind, buy, n, arr, dp) {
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
            profit = Math.max(0 + this.func(ind + 1, 0, n, arr, dp), (-1)*arr[ind] + this.func(ind + 1, 1, n, arr, dp));
        }
        
        // We can sell the stock
        if (buy === 1) { 
            profit = Math.max(0 + this.func(ind + 1, 1, n, arr, dp), arr[ind] + this.func(ind + 1, 0, n, arr, dp));
        }

        /* Store the value in dp array and
        return the calculated profit */
        dp[ind][buy] = profit;
        return dp[ind][buy];
    }

    // Function to calculate the maximum profit earned 
    stockBuySell(arr, n) {
        if (n === 0) 
            return 0;
        // Initialize a DP table to memoize results
        let dp = new Array(n).fill().map(() => new Array(2).fill(-1));

        let ans = this.func(0, 0, n, arr, dp);
        
        // Return the maximum profit
        return ans;
    }
}
    const n = 6;
    const arr = [7, 1, 5, 3, 6, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));

// Complexity Analysis: 
// Time Complexity: O(N*2), There are N*2 states, therefore at max ‘N*2’ new problems will be solved.

// Space Complexity:O(N*2) + O(N), As we are using a recursion stack space of O(N) and a 2D array O(N*2).




//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20II/-9xOOLVPw
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20stocks/Best%20time%20to%20buy%20and%20sell%20stock%20II/-PcfRgD5B

class Solution {
    // Function to find maximum profit earned using tabulation
    func(arr, n) {
        // Create a DP table to memoize results
        let dp = new Array(n + 1).fill().map(() => new Array(2).fill(-1));

        // Base condition
        dp[n][0] = dp[n][1] = 0;

        let profit;

        // Loop through the array in reverse order
        for (let ind = n - 1; ind >= 0; ind--) {
            for (let buy = 0; buy <= 1; buy++) {
                // We can buy the stock
                if (buy === 0) { 
                    profit = Math.max(0 + dp[ind + 1][0], (-1)*arr[ind] + dp[ind + 1][1]);
                }
            
                // We can sell the stock
                if (buy === 1) { 
                    profit = Math.max(0 + dp[ind + 1][1], arr[ind] + dp[ind + 1][0]);
                }

                dp[ind][buy] = profit;
            }
        }

        /* The maximum profit is stored in
        dp[0][0] after all calculations*/
        return dp[0][0];
    }

    // Function to calculate the maximum profit earned
    stockBuySell(arr, n) {
        // Return the maximum profit
        return this.func(arr, n);
    }
}

function main() {
    const n = 6;
    const arr = [7, 1, 5, 3, 6, 4];
    
    // Create an instance of Solution class
    const sol = new Solution();

    // Call the stockBuySell function and print the result
    console.log("The maximum profit that can be generated is", sol.stockBuySell(arr, n));
}

main();


// Complexity Analysis: 
// Time Complexity: O(N*2), As, here are two nested loops that account for O(N*2) complexity.

// Space Complexity:O(N*2), As a 2D array of size N*2 is used.



//Speed Optimaization



