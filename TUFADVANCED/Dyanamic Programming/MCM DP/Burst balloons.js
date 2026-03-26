// Burst balloons
// 100
// Hard
// Companies
// Hint
// IFQ
// Given n balloons, indexed from 0 to n - 1, each balloon is painted with a number on it represented by an array nums. Burst all the balloons.



// If the ith balloon is burst, the coins obtained are nums[i - 1] * nums[i] * nums[i + 1]. If i - 1 or i + 1 goes out of bounds of the array, treat it as if there is a balloon with a 1 painted on it.



// Return the maximum coins that can be collected by bursting the balloons wisely.


// Examples:
// Input : nums = [3, 1, 5, 8]

// Output : 167

// Explanation :

// nums = [3, 1, 5, 8] --> [3, 5, 8] --> [3, 8] --> [8] --> []

// coins = 3*1*5  +  3*5*8  + 1*3*8 + 1*8*1 = 167.

// Input : nums = [1, 2, 3, 4]

// Output : 40

// Explanation :

// nums = [1, 2, 3, 4] --> [1, 2, 4] --> [1, 4] --> [4] --> []

// coins = 2*3*4 + 1*2*4 + 1*1*4 + 1*4*1 = 40.

// Input : nums = [1, 5]

// Output:
// 8
// 9
// 10
// 11

// Submit
// Constraints:
// 1 <= n <= 300
// 1 <= nums[i] <= 100

// Hint 1
// Define dp[i][j] as the maximum coins obtained by bursting balloons in the range [i, j].

// Hint 2
// "The final burst at k contributes nums[i-1] * nums[k] * nums[j+1] coins. Solve subproblems first, then use them to compute dp[i][j]."





//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Burst%20balloons/-N0mVy72R
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Burst%20balloons/-8hq0zrc9
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Burst%20balloons/-AuKqpi7J
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Burst%20balloons/-Iu9LDJJb

/*It is a pseudocode and it not tied to
any specific programming language*/

f(i, j){
    //Partition loop
    for(int ind = i; ind <= j; ind++){
        cost = a[ind]*a[i-1]*a[j+1] + f(i, ind-1) + f(ind+1, j)
    }
}




/*It is a pseudocode and it not tied to
any specific programming language*/

f(i, j){
    maxi = INT_MIN
    for(int ind = i; ind <= j; ind++){
        cost = a[ind]*a[i-1]*a[j+1] + f(i, ind-1) + f(ind+1, j)
        maxi = max(cost, maxi)
    }
}

class Solution {
    /* Recursive function to calculate
    the maximum coins obtained*/
    func(i, j, nums) {
        if (i > j) return 0;
        let maxCoins = Number.MIN_VALUE;

        // Iterate through each balloon to burst last
        for (let k = i; k <= j; k++) {
            /* Calculate the coins obtained
            by bursting the k-th balloon last*/
            let coins = nums[i - 1] * nums[k] * nums[j + 1];

            /* Recursively calculate the maximum
            coins for the remaining balloons*/
            let remainingCoins = this.func(i, k - 1, nums) + this.func(k + 1, j, nums);

            // Update the maximum coins
            maxCoins = Math.max(maxCoins, coins + remainingCoins);
        }
        // Return the result
        return maxCoins;
    }

    // Function to calculate the maximum coins obtained
    maxCoins(nums) {
        let n = nums.length;

        // Add 1 to the beginning and end of nums array
        nums = [1, ...nums, 1];

        // Call the helper function to compute maximum coins
        return this.func(1, n, nums);
    }
}

const nums = [3, 1, 5, 8];

// Create an instance of Solution class
const sol = new Solution();

console.log("Maximum coins obtained:", sol.maxCoins(nums));


// Complexity Analysis: 
// Time Complexity: Exponential.

// Space Complexity: O(N), As we are using auxiliary stack space of O(N).



//Memoization
class Solution {
    /* Recursive function to calculate
    the maximum coins obtained*/
    func(i, j, nums, dp) {
        if (i > j) return 0;
        
        // Check if the subproblem is already solved
        if (dp[i][j] !== -1) return dp[i][j];
        
        let maxCoins = Number.MIN_VALUE;

        // Iterate through each balloon to burst last
        for (let k = i; k <= j; k++) {
            /* Calculate the coins obtained
            by bursting the k-th balloon last*/
            let coins = nums[i - 1] * nums[k] * nums[j + 1];
            
            /* Recursively calculate the maximum 
            coins for the remaining balloons*/
            let remainingCoins = this.func(i, k - 1, nums, dp) + this.func(k + 1, j, nums, dp);
            
            // Update the maximum coins
            maxCoins = Math.max(maxCoins, coins + remainingCoins);
        }
        // Return the result
        dp[i][j] = maxCoins;
        return dp[i][j];
    }

    // Function to calculate the maximum coins obtained
    maxCoins(nums) {
        let n = nums.length;

        // Add 1 to the beginning and end of nums array
        nums = [1, ...nums, 1];

        // Create a DP array for memoization
        let dp = Array.from({ length: n + 2 }, () => Array(n + 2).fill(-1));

        // Call the helper function to compute maximum coins
        return this.func(1, n, nums, dp);
    }
}

const nums = [3, 1, 5, 8];

// Create an instance of Solution class
const sol = new Solution();

console.log("Maximum coins obtained:", sol.maxCoins(nums));


// Complexity Analysis: 
// Time Complexity: O(N3), There are total N2 no. of states. And for each state, we are running a partitioning loop roughly for N times.

// Space Complexity: O(N2) + Auxiliary stack space of O(N), N2 for the dp array we are using.



//Tabulation





class Solution {
    // Function to calculate the maximum coins obtained
    maxCoins(nums) {
        let n = nums.length;
        
        // Add 1 to the beginning and end of nums array
        nums = [1, ...nums, 1];
        
        // Create a DP array for memoization
        let dp = Array.from({ length: n + 2 }, () => Array(n + 2).fill(0));
        
        for (let i = n; i >= 1; i--) {
            for (let j = 1; j <= n; j++) {
                if (i > j) continue;
                let maxi = Number.MIN_VALUE;
                
                /* Iterate through each possible 
                balloon to burst last*/
                for (let ind = i; ind <= j; ind++) {
                    
                    /* Calculate the coins obtained by 
                    bursting the ind-th balloon last*/
                    let coins = nums[i - 1] * nums[ind] * nums[j + 1];
                    
                    // Calculate the maximum coins for the remaining balloons
                    let remainingCoins = dp[i][ind - 1] + dp[ind + 1][j];
                    
                    // Update the maximum coins
                    maxi = Math.max(maxi, coins + remainingCoins);
                }
                
                // Store the maximum value in dp table
                dp[i][j] = maxi;
            }
        }
        
        // Return the result
        return dp[1][n];
    }
}

const nums = [3, 1, 5, 8];

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("Maximum coins obtained:", sol.maxCoins(nums));


// Complexity Analysis:
// Time Complexity:O(N3), There are total N2 no. of states. And for each state, we are running a partitioning loop roughly for N times

// Space Complexity:O(N2), N2 for the dp array we are using.