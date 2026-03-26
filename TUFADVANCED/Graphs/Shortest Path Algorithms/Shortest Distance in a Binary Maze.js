// Shortest Distance in a Binary Maze
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an n x m matrix grid where each cell contains either 0 or 1, determine the shortest distance between a source cell and a destination cell. You can move to an adjacent cell (up, down, left, or right) if that adjacent cell has a value of 1. The path can only be created out of cells containing 1. If the destination cell is not reachable from the source cell, return -1.


// Examples:
// Input: grid = [[1, 1, 1, 1],[1, 1, 0, 1],[1, 1, 1, 1],[1, 1, 0, 0],[1, 0, 0, 1]], source = [0, 1], destination = [2, 2]

// Output: 3

// Explanation: The shortest path from (0, 1) to (2, 2) is:

// Move down to (1, 1)

// Move down to (2, 1)

// Move right to (2, 2)

// Thus, the shortest distance is 3

// Input: grid = [[1, 1, 1, 1, 1],[1, 1, 1, 1, 1],[1, 1, 1, 1, 0],[1, 0, 1, 0, 1]], source = [0, 0], destination = [3, 4]

// Output: -1

// Explanation: 

// Since, there is no path possible between the source cell and the destination cell, hence we return -1.

// Input: grid = [[1, 0, 1],[1, 1, 0],[1, 1, 1]], source = [0, 0], destination = [2, 2]

// Output:
// 3
// 2
// 5
// 4

// Submit
// Constraints:
// 1 ≤ n, m ≤ 500
// grid[i][j] == 0 or grid[i][j] == 1
// The source and destination cells are always inside the given matrix.

// Hint 1
// Check if either the source or destination cell is 0. If so, return -1 (impossible to reach). Use a queue for BFS traversal, storing (row, col, distance). Maintain a visited matrix to prevent cycles.

// Hint 2
// Process each cell, exploring its 4 valid neighbors (up, down, left, right), and update their distances if they are not visited and have value 1. If we reach the destination cell, return the current distance. If

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/-p7U0Gs4P



https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Shortest%20Distance%20in%20a%20Binary%20Maze/k1.drawio.png-URDc9mF3
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Shortest%20Distance%20in%20a%20Binary%20Maze/02.drawio.png-_GnKHA2M
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Shortest%20Distance%20in%20a%20Binary%20Maze/03.drawio.png-ICa_lMCQ
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Shortest%20Distance%20in%20a%20Binary%20Maze/04.drawio.png-3_fkXc6Q
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Shortest%20Distance%20in%20a%20Binary%20Maze/05.drawio.png-xinr2Q01



class Solution {

    // Delta row and column array
    delRow = [-1, 0, 1, 0];
    delCol = [0, -1, 0, 1];

    // Function to check if a cell is valid
    isValid(row, col, n, m) {
        // Return false if the cell is invalid
        if (row < 0 || row >= n) return false;
        if (col < 0 || col >= m) return false;
        // Return true if the cell is valid
        return true;
    }

    // Function to determine the shortest distance
    // between source and destination
    shortestPath(grid, source, destination) {
        // Edge Case
        if (source[0] === destination[0] && 
            source[1] === destination[1])
            return 0;

        // Queue data structure to store the pairs of the 
        // form: {dist, {coordinates of cell}}
        const q = [];
        
        // Dimensions of grid
        const n = grid.length;
        const m = grid[0].length;

        // Distance matrix
        const dist = Array.from(
            { length: n }, 
            () => Array(m).fill(Infinity)
        );
        
        // Distance of source from itself is zero
        dist[source[0]][source[1]] = 0;
        
        // Add the source to queue
        q.push([0, source[0], source[1]]);

        // Until the queue is empty
        while (q.length > 0) {
            // Get the element
            const [dis, row, col] = q.shift();

            // Iterate through all the neighbors
            for (let i = 0; i < 4; i++) {
                
                // Coordinates of the new cell
                const newRow = row + this.delRow[i];
                const newCol = col + this.delCol[i];

                // Checking the validity of the cell and 
                // updating if a shorter distance is found
                if (this.isValid(newRow, newCol, n, m) && 
                    grid[newRow][newCol] === 1 && 
                    dis + 1 < dist[newRow][newCol]) {
                    
                    // Update the distance
                    dist[newRow][newCol] = 1 + dis;

                    // Return the distance if the destination is reached
                    if (newRow === destination[0] && 
                        newCol === destination[1])
                        return dis + 1;
                    
                    // Add the new cell to queue
                    q.push([1 + dis, newRow, newCol]);
                }
            }
        }
        
        // If no path is found from source to destination
        return -1;
    }
}

const main = () => {
    const source = [0, 1];
    const destination = [2, 2];
    
    const grid = [
        [1, 1, 1, 1],
        [1, 1, 0, 1],
        [1, 1, 1, 1],
        [1, 1, 0, 0],
        [1, 0, 0, 1]
    ];
    
    // Creating an instance of 
    // Solution class
    const sol = new Solution();
    
    // Function call to determine the shortest 
    // distance between source and destination
    const ans = sol.shortestPath(grid, source, destination);
    
    console.log(`The shortest distance from the source to destination is: ${ans}`);
};

main();



// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of the grid)
// A simple BFS traversal takes O(V+E) time where V and E represent the number of cells and number of edges.
// Because, V = N*M and E = 4*N*M, the overall time complexity is O(N*M).

// Space Complexity: O(N*M) The distance array takes O(N*M) space and the queue space can go upto O(N*M) in the worst case.