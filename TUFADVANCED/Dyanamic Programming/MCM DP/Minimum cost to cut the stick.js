// Minimum cost to cut the stick
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a wooden stick of length n units. The stick is labelled from 0 to n. Given an integer array cuts where cuts[i] denotes a position you should perform a cut at. Perform the cuts in any order, you can change the order of the cuts as you wish.



// The cost of one cut is the length of the stick to be cut, the total cost is the sum of costs of all cuts. When a stick is cut, it will be split into two smaller sticks (i.e. the sum of their lengths is the length of the stick before the cut). Return the minimum total cost of the cuts.


// Examples:
// Input : n = 7, cuts = [1, 3, 4, 5]

// Output : 16

// Explanation : Using cuts order = [1, 3, 4, 5] as in the input leads to the following scenario:

// The first cut is done to a rod of length 7 so the cost is 7. The second cut is done to a rod of length 6 (i.e. the second part of the first cut), the third is done to a rod of length 4 and the last cut is to a rod of length 3. The total cost is 7 + 6 + 4 + 3 = 20.


https://static.takeuforward.org/content/ProblemSetter-2YUsxw__


// Rearranging the cuts to be [3, 5, 1, 4] for example will lead to a scenario with total cost = 16 (as shown in the example photo 7 + 4 + 3 + 2 = 16).

https://static.takeuforward.org/content/ProblemSetter-bR5hVQbX

// Input : n = 7, cuts = [1, 3, 6]

// Output : 14

// Explanation : The optimal order for cutting the stick is [3, 1, 6].

// The cost will be => 7 + 3 + 4 => 14.

// Input : n = 6, cuts = [1, 2, 5]

// Output:
// 8
// 10
// 12
// 13

// Submit
// Constraints:
// 2 <= n <= 105
// 1 <= cuts.length <= min(n-1, 100)
// 1 <= cuts[i] <= n - 1
// All integers in cuts array are unique.

// Hint 1
// "Define dp[i][j] as the minimum cost to cut the stick between cuts[i] and cuts[j]. The goal is to minimize the sum of the stick lengths at each cut."

// Hint 2
// "Sort cuts and add 0 (start) and n (end) to the array. For each subproblem (i, j), try every possible cut k between them: dp[i][j]= i



///Recustion
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Minimum%20cost%20to%20cut%20the%20stick/-49FwRcgt
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Minimum%20cost%20to%20cut%20the%20stick/-3jsskuDV

/*It is a pseudocode and it not tied to
any specific programming language*/

f(i, j){
    for(int ind = i; ind <= j; ind++){
        ans = cuts[j+1] - cuts[i-1] + f(i, ind-1, cuts) + f(ind+1, j, cuts)
    }
}


https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Minimum%20cost%20to%20cut%20the%20stick/-30SIDMB-
/*It is a pseudocode and it not tied to
any specific programming language*/

f(i, j){
    mini = INT_MAX
    for(int ind = i; ind <= j; ind++){
        ans = cuts[j+1] - cuts[i-1] + f(i, ind-1, cuts) + f(ind+1, j, cuts)
        mini = min(mini, ans)
    }
}

class Solution {
    // Function to calculate the minimum cost incurred
    func(i, j, cuts) {
        /* Base case: If i is greater than
        j, there are no cuts to consider.*/
        if (i > j) {
            return 0;
        }

        let mini = Number.MAX_VALUE;

        for (let ind = i; ind <= j; ind++) {
            /* Calculate the cost for 
            making a cut at position 'ind'.*/
            let ans = cuts[j + 1] - cuts[i - 1] + this.func(i, ind - 1, cuts) + this.func(ind + 1, j, cuts);

            mini = Math.min(mini, ans);
        }
        // Return the result
        return mini;
    }

    // Function to compute the minimum cost
    minCost(n, cuts) {
        let c = cuts.length;
        /* Modify the cuts array by adding 0
        at the beginning and 'n' at the end.*/
        cuts = [0, ...cuts.sort((a, b) => a - b), n];

        // Call the recursive function to find minimum cost.
        return this.func(1, c, cuts,);
    }
}

const cuts = [3, 5, 1, 4];
const n = 7;

// Create an instance of Solution class
const sol = new Solution();

console.log("The minimum cost incurred is:", sol.minCost(n, cuts));


// Complexity Analysis: 
// Time Complexity: Exponential.

// Space Complexity: O(N), We are using an auxiliary recursion stack space O(N).


//Memoization
class Solution {
    // Function to calculate the minimum cost incurred
    func(i, j, cuts, dp) {
        /* Base case: If i is greater than
        j, there are no cuts to consider.*/
        if (i > j) {
            return 0;
        }

        // Check if the subproblem is already solved
        if (dp[i][j] !== -1) {
            return dp[i][j];
        }

        let mini = Number.MAX_VALUE;

        for (let ind = i; ind <= j; ind++) {
            /* Calculate the cost for 
            making a cut at position 'ind'.*/
            let ans = cuts[j + 1] - cuts[i - 1] + this.func(i, ind - 1, cuts, dp) + this.func(ind + 1, j, cuts, dp);

            mini = Math.min(mini, ans);
        }
        // Return the result
        dp[i][j] = mini;
        return mini;
    }

    // Function to compute the minimum cost
    minCost(n, cuts) {
        let c = cuts.length;
        /* Modify the cuts array by adding 0
        at the beginning and 'n' at the end.*/
        cuts = [0, ...cuts.sort((a, b) => a - b), n];

        // Create a DP table to store calculated values.
        let dp = Array.from({ length: c + 1 }, () => Array(c + 1).fill(-1));

        // Call the recursive function to find minimum cost.
        return this.func(1, c, cuts, dp);
    }
}

const cuts = [3, 5, 1, 4];
const n = 7;

// Create an instance of Solution class
const sol = new Solution();

console.log("The minimum cost incurred is:", sol.minCost(n, cuts));


// Complexity Analysis: 
// Time Complexity: O(N*N*N), There are N*N states and we explicitly run a loop inside the function which will run for N times, therefore at max ‘N*N*N’ new problems will be solved.

// Space Complexity:O(N*N) + O(N). We are using an auxiliary recursion stack space O(N) and a 2D array O(N*N).





//Tabulation



class Solution {
    // Function to compute the minimum cost incurred
    minCost(n, cuts) {
        let c = cuts.length;
        
        /* Modify the cuts array by adding 0 
        at the beginning and 'n' at the end.*/
        cuts.push(n);
        cuts.push(0);
        cuts.sort((a, b) => a - b);

        // Create a DP table to store calculated values.
        let dp = Array.from({ length: c + 2 }, () => Array(c + 2).fill(0));

        for (let i = c; i >= 1; i--) {
            for (let j = 1; j <= c; j++) {
                if (i > j) continue;

                let mini = Number.MAX_VALUE;

                for (let ind = i; ind <= j; ind++) {
                    /* Calculate the cost for
                    making a cut at position 'ind'.*/
                    let ans = cuts[j + 1] - cuts[i - 1] + dp[i][ind - 1] + dp[ind + 1][j];

                    mini = Math.min(mini, ans);
                }
                // Store the minimum value in dp table
                dp[i][j] = mini;
            }
        }
        // Return the result
        return dp[1][c];
    }
}

const cuts = [3, 5, 1, 4];
const n = 7;

// Create an instance of Solution class
const sol = new Solution();

console.log("The minimum cost incurred is:", sol.minCost(n, cuts));




// Complexity Analysis:
// Time Complexity:O(N*N*N), There are 2 variables i and j, therefore, N*N states and we explicitly run a loop inside the function which will run for N times, therefore at max ‘N*N*N’ new problems will be solved.

// Space Complexity:O(N*N), We are using a 2D array O(N*N).


