// Rat in a Maze
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a grid of dimensions n x n. A rat is placed at coordinates (0, 0) and wants to reach at coordinates (n-1, n-1).



// Find all possible paths that rat can take to travel from (0, 0) to (n-1, n-1). The directions in which rat can move are 'U' (up) , 'D' (down) , 'L' (left) , 'R' (right).



// The value 0 in grid denotes that the cell is blocked and rat cannot use that cell for travelling, whereas value 1 represents that rat can travel through the cell. If the cell (0, 0) has 0 value, then mouse cannot move to any other cell.



// Note :

// In a path no cell can be visited more than once.
// If there is no possible path then return empty vector.

// Examples:
// Input : n = 4 , grid = [ [1, 0, 0, 0] , [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1] ]

// Output : [ "DDRDRR" , "DRDDRR" ]

// Explanation : The rat has two different path to reach (3, 3).

// The first path is (0, 0) => (1, 0) => (2, 0) => (2, 1) => (3, 1) => (3, 2) => (3, 3).

// The second path is (0,0) => (1,0) => (1,1) => (2,1) => (3,1) => (3,2) => (3,3).

// Input : n = 2 , grid = [ [1, 0] , [1, 0] ]

// Output : -1

// Explanation : There is no path that rat can choose to travel from (0,0) to (1,1).

// Input : n = 3 , grid = [ [1, 0, 0] , [1, 1, 0], [0, 1, 1] ]

// Output:
// [ 'DDRR' ]
// [ 'DRRD' ]
// [ 'RRDD' ]
// [ 'DRDR']

// Submit
// Constraints:
// 2 <= n <= 5
// 0 <= grid[i][j] <= 1

// Similar Problems

// Hint 1
// Use recursion to explore all possible moves from the current cell. At each step, check if the current cell is valid for traversal (inside the grid, unvisited, and not blocked). If valid, mark the cell as visited and attempt to move in all four possible directions. Append the direction (U, D, L, R) to the current path while moving.

// Hint 2
// If the current cell is (n−1,n−1), it means the rat has reached the destination. Add the current path to the list of results. If the current cell is invalid (out of bounds, blocked, or already visited), return immediately without


https://static.takeuforward.org/premium/Recursion/FAQs%20Hard/Rat%20in%20a%20Maze/-WE5FzHgz



class Solution {
    constructor() {
        this.result = [];
    }

    // Recursive function to find paths
    path(m, x, y, dir, n) {
        // If destination is reached, add path to result
        if (x === n - 1 && y === n - 1) {
            this.result.push(dir);
            return;
        }

        // If cell is blocked, return
        if (m[x][y] === 0) return;

        // Mark cell as visited by setting it to 0
        m[x][y] = 0;

        // Move up if possible
        if (x > 0) this.path(m, x - 1, y, dir + 'U', n);
        // Move left if possible
        if (y > 0) this.path(m, x, y - 1, dir + 'L', n);
        // Move down if possible
        if (x < n - 1) this.path(m, x + 1, y, dir + 'D', n);
        // Move right if possible
        if (y < n - 1) this.path(m, x, y + 1, dir + 'R', n);

        // Unmark cell as visited by setting it to 1
        m[x][y] = 1;
    }

    findPath(grid) {
        const n = grid.length;
        this.result = [];

        // If starting or ending cell is blocked, return empty result
        if (grid[0][0] === 0 || grid[n - 1][n - 1] === 0) return this.result;

        // Start finding paths from (0, 0)
        this.path(grid, 0, 0, "", n);

        // Sort the result paths
        this.result.sort();

        return this.result;
    }
}

// Example usage
const sol = new Solution();
const grid = [
    [1, 0, 0, 0, 0],
    [1, 1, 0, 1, 1],
    [0, 1, 0, 0, 1],
    [0, 1, 1, 1, 1],
    [0, 0, 0, 0, 1]
];

const paths = sol.findPath(grid);

for (const path of paths) {
    console.log(path);
}


// Time Complexity : The time complexity is O(4^(N^2)) due to recursion exploring all paths in the grid.

// Space Complexity :The space complexity is O(N^2) for the recursion stack and result storage.