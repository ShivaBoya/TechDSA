// Paint House
// 100
// Medium
// Companies
// Hint
// IFQ
// There is a row of n houses, where each house can be painted one of three colors: red, blue, or green. The cost of painting each house with a certain color is different. You have to paint all the houses such that no two adjacent houses have the same color.



// The cost of painting each house with a certain color is represented by an n x 3 cost matrix costs.



// For example, costs[0][0] is the cost of painting house 0 with the color red; costs[1][2] is the cost of painting house 1 with color green, and so on...
// Return the minimum cost to paint all houses.


// Examples:
// Input: costs = [[17,2,17],[16,16,5],[14,3,19]]

// Output: 10

// Explanation: Paint house 0 into blue, paint house 1 into green, paint house 2 into blue.

// Minimum cost: 2 + 5 + 3 = 10.

// Input: costs = [[7,6,2]]

// Output: 2

// Explaination : Painting house 0 into green is minimum cost possibe .

// Input: costs = [[13,19,11],[13,16,7],[14,12,19],[17,20,17],[16,16,5],[14,3,19]]

// Output:
// 57
// 48
// 60
// 73

// Submit
// Constraints:
// costs.length == n
// costs[i].length == 3
// 1 <= n <= 100
// 1 <= costs[i][j] <= 20

// Similar Problems

// Paint House II

// TUF Logo

// Paint Fence

// TUF Logo

// Minimum Path Cost in a Grid


// Hint 1
// Brute force approach will be try all possible combinations where no two adjacent houses have the same color. Compute the cost for each valid configuration and find the minimum.

// Hint 2
// Optimally, Define dp[i][c] as the minimum cost to paint house i with color c. Transition relations will be: dp[i][red] = costs[i][0] + min(dp[i-1][blue], dp[i-1][green]) dp[i][blue] = costs[i][1] + min(dp[i-1][red], dp[i-1][green]) dp[i][green] = costs[i][2] + min(dp[i-1][red], dp[i-1][blue]) Final answer: min(dp[n-1][0], dp[n-1][1], dp[n-1][2])
https://static.takeuforward.org/premium/Medium/Paint%20House/recursion-OoKLzJo7


class Solution {
    constructor() {
        this.costs = [];  
    }
    minCost(costs) {
        // Handle empty input case
        if (costs.length === 0) {  
            return 0;
        }
        this.costs = costs;  
        /* Try all three colors for the first 
          house and return the minimum cost */
        return Math.min(this.paintCost(0, 0), Math.min(this.paintCost(0, 1), this.paintCost(0, 2)));
    }
    paintCost(n, color) {
        let totalCost = this.costs[n][color];  
         // Base case: last house, no further recursion
        if (n === this.costs.length - 1) { 
            return totalCost;
        }
         // If current house is red
        else if (color === 0) { 
            // Next house can be green (1) or blue (2), take the minimum
            totalCost += Math.min(this.paintCost(n + 1, 1), this.paintCost(n + 1, 2));
        }
        // If current house is green
        else if (color === 1) {  
            // Next house can be red (0) or blue (2), take the minimum
            totalCost += Math.min(this.paintCost(n + 1, 0), this.paintCost(n + 1, 2));
        }
        // If current house is blue (color === 2)
        else {  
            // Next house can be red (0) or green (1), take the minimum
            totalCost += Math.min(this.paintCost(n + 1, 0), this.paintCost(n + 1, 1));
        }
        return totalCost;  
    }
}
const solution = new Solution();
const costs = [[17, 2, 17], [16, 16, 5], [14, 3, 19]];
console.log("Minimum cost: " + solution.minCost(costs));  
