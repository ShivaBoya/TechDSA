// Paint House II
// 100
// Medium
// Companies
// Hint
// IFQ
// There are a row of n houses, each house can be painted with one of the k colors. The cost of painting each house with a certain color is different. You have to paint all the houses such that no two adjacent houses have the same color.

// The cost of painting each house with a certain color is represented by an n x k cost matrix costs.

// For example, costs[1][0] is the cost of painting house 1 with color 0; costs[1][2] is the cost of painting house 1 with color 2, and so on...
// Return the minimum cost to paint all houses.

// Note : Try to solve in O(nk)


// Examples:
// Input: costs = [[1,5,3],[2,9,4]]

// Output: 5

// Explanation:

// Paint house 0 into color 0, paint house 1 into color 2. Minimum cost: 1 + 4 = 5; 

// Or paint house 0 into color 2, paint house 1 into color 0. Minimum cost: 3 + 2 = 5.

// Input: costs = [[1,3],[4,4]]

// Output: 5

// Paint house 0 into color 0, paint house 1 into color 1. Minimum cost: 1 + 4 = 5;

//  Input: [[7,5,8],[9,9,1]]

// Output:
// 4
// 2
// 7
// 6

// Submit
// Constraints:
// costs.length == n
// costs[i].length == k
// 1 <= n <= 100
// 2 <= k <= 20
// 1 <= costs[i][j] <= 20

// Similar Problems

// Paint House

// TUF Logo

// Paint Fence

// TUF Logo

// Minimum Path Cost in a Grid


// Hint 1
// Define dp[i][c] as the minimum cost to paint up to house i with color c, ensuring i and i-1 have different colors. Transition: dp[i][c] = costs[i][c] + min(dp[i-1][j]) for j ≠ c.

// Hint 2
// Instead of checking all k colors for min(dp[i-1][j]), track the smallest and second smallest costs from the previous row. If the current color is the same as the one with the smallest cost, use the second smallest instead.


