// N Queen
// 100
// Hard
// Companies
// Hint
// IFQ
// The challenge of arranging n queens on a n × n chessboard so that no two queens attack one another is known as the "n-queens puzzle."



// Return every unique solution to the n-queens puzzle given an integer n. The answer can be returned in any sequence.



// Every solution has a unique board arrangement for the placement of the n-queens, where 'Q' and '.' stand for a queen and an empty space, respectively.


// Examples:
// Input : n = 4

// Output : [[".Q.." , "...Q" , "Q..." , "..Q."] , ["..Q." , "Q..." , "...Q" , ".Q.."]]

// Explanation : There are two possible combinations as shown below.


https://static.takeuforward.org/content/ProblemSetter-LYFMng9U


// Input : n = 2

// Output : [ [] ]

// Explanation : There is no possible combination for placing two queens on a board of size 2*2.

// Input : n = 1

// Output:
// [ ['Q'] ]
// [ [' . '] ]

// Submit
// Constraints:
// 1 <= n <= 9

// Similar Problems

// Hint 1
// Use backtracking to try placing queens row by row.

// Hint 2
// Use sets to efficiently track conflicts in columns, main diagonals, and anti-diagonals. Prune invalid branches early to reduce unnecessary computations.



https://static.takeuforward.org/premium/Recursion/FAQs%20Hard/N%20Queen/-_mXbF8Vg




class Solution {
    // Check if it's safe to place a queen at board[row][col]
    safe(board, row, col) {
        let r = row, c = col;

        // Check upper left diagonal
        while (r >= 0 && c >= 0) {
            if (board[r][c] === 'Q') return false;
            r--;
            c--;
        }

        // Reset to the original position
        r = row;
        c = col;

        // Check left side
        while (c >= 0) {
            if (board[r][c] === 'Q') return false;
            c--;
        }

        // Reset to the original position
        r = row;
        c = col;

        // Check lower left diagonal
        while (r < board.length && c >= 0) {
            if (board[r][c] === 'Q') return false;
            r++;
            c--;
        }

        // If no queens are found, it's safe
        return true;
    }

    // Function to place queens on the board
    func(col, ans, board) {
        // If all columns are filled, add the solution to the answer
        if (col === board.length) {
            ans.push([...board]);
            return;
        }

        // Try placing a queen in each row for the current column
        for (let row = 0; row < board.length; row++) {
            // Check if it's safe to place a queen
            if (this.safe(board, row, col)) {
                // Place the queen
                let charArray = board[row].split('');
                charArray[col] = 'Q';
                board[row] = charArray.join('');
                
                // Recursively place queens in the next columns
                this.func(col + 1, ans, board);
                
                // Remove the queen and backtrack
                charArray[col] = '.';
                board[row] = charArray.join('');
            }
        }
    }

    // Solve the N-Queens problem
    solveNQueens(n) {
        // List to store the solutions
        const ans = [];
        // Initialize the board with empty cells
        const board = Array(n).fill('.'.repeat(n));

        // Start placing queens from the first column
        this.func(0, ans, board);
        return ans;
    }
}

// Main method to test the solution
const solution = new Solution();
const n = 4; // Example with 4 queens
const solutions = solution.solveNQueens(n);

// Print all solutions
for (const sol of solutions) {
    for (const row of sol) {
        console.log(row);
    }
    console.log();
}



// Complexity Analysis
// Time Complexity : The time complexity is O(N!), where N is the number of queens, due to the recursive search through potential placements and backtracking.

// Space Complexity : The space complexity is O(N), for the recursion stack and the storage of the solutions.