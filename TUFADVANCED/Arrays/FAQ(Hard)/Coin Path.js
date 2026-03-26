// Coin Path
// 100
// Hard
// Companies
// Hint
// IFQ
// You are given an integer array coins (1-indexed) of length n and an integer maxJump. You can jump to any index i of the array coins if coins[i] != -1 and you have to pay coins[i] when you visit index i. In addition to that, if you are currently at index i, you can only jump to any index i + k where i + k <= n and k is a value in the range [1, maxJump].

// You are initially positioned at index 1 (coins[1] is not -1). You want to find the path that reaches index n with the minimum cost.

// Return an integer array of the indices that you will visit in order so that you can reach index n with the minimum cost. If there are multiple paths with the same cost, return the lexicographically smallest such path. If it is not possible to reach index n, return an empty array.

// A path p1 = [Pa1, Pa2, ..., Pax] of length x is lexicographically smaller than p2 = [Pb1, Pb2, ..., Pbx] of length y, if and only if at the first j where Paj and Pbj differ, Paj < Pbj; when no such j exists, then x < y.


// Examples:
// Input: coins = [2,4,-1,4,3], maxJump = 2

// Output: [1,2,4,5]

// Input: coins = [4,2,4,-1,5], maxJump = 1

// Output: []

// Input: coins = [3,4,6,-1,5,3], maxJump = 2

// Output:
// [1,3,5,6]
// [1,2,3,5,6]
// [1,2,5,6]
// [1,2,4,6]

// Submit
// Constraints:
// 1 <= coins.length <= 1000
// -1 <= coins[i] <= 100
// coins[1] != -1
// 1 <= maxJump <= 100

// Hint 1
// This is a shortest-path problem in a graph where nodes are indices and edges are jumps from i to i+k. The cost of entering node j is coins[j]. So a modified Dijkstra’s algorithm is ideal.

// Hint 2
// When using Dijkstra, if you use a min-heap (priority queue), sort by (total cost, current index, path) — the heap will naturally return the path with the lowest cost and smallest lexicographical order.
https://static.takeuforward.org/premium/Hard/Coin%20Path/recursion-ZV6u0nUr
class Solution {
    cheapestJump(A, B) {
        let n = A.length;
        let next = new Array(n).fill(-1);

        /*
         * The jump function is called to populate the next array.
         * This function determines the minimum cost required to reach the end of the array
         * and fills the next array with indices that indicate the optimal path.
         */
        this.jump(A, B, 0, next);

        let res = [];
        let i = 0;

        /*
         * The path is reconstructed by following the indices stored in the next array.
         * If a valid path exists, the indices are added to the result vector.
         */
        while (i < n && next[i] > 0) {
            res.push(i + 1);
            i = next[i];
        }

        /*
         * If the last index is reached and its value is non-negative,
         * it is added to the result; otherwise, an empty vector is returned.
         */
        if (i === n - 1 && A[i] >= 0)
            res.push(n);
        else
            return [];

        return res;
    }

    jump(A, B, i, next) {
        /*
         * Base case: If the last index is reached and has a non-negative value,
         * return its value as the cost.
         */
        if (i === A.length - 1 && A[i] >= 0)
            return A[i];

        let min_cost = Infinity;

        /*
         * Iterates over possible jumps from index i to i + B.
         * If the next index is valid and has a non-negative value, the recursive call
         * is made to determine the cost of reaching the end.
         * The minimum cost is updated along with the next array.
         */
        for (let j = i + 1; j <= i + B && j < A.length; j++) {
            if (A[j] >= 0) {
                let cost = A[i] + this.jump(A, B, j, next);
                if (cost < min_cost) {
                    min_cost = cost;
                    next[i] = j;
                }
            }
        }

        return min_cost;
    }
}

(() => {
    /*
     * Example usage of the Solution class.
     * A test case is provided where the function is called,
     * and the result is printed.
     */
    let sol = new Solution();
    let A = [1, 2, 4, -1, 2];
    let B = 2;

    let result = sol.cheapestJump(A, B);

    console.log(result.join(" "));
})();
