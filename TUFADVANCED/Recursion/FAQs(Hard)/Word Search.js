// Word Search
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a grid of n x m dimension grid of characters board and a string word.The word can be created by assembling the letters of successively surrounding cells, whether they are next to each other vertically or horizontally. It is forbidden to use the same letter cell more than once.

// Return true if the word exists in the grid otherwise false.


// Examples:
// Input : board = [ ["A", "B", "C", "E"] , ["S" ,"F" ,"C" ,"S"] , ["A", "D", "E", "E"] ] , word = "ABCCED"

// Output : true

// Explanation : The word is coloured in yellow.



https://static.takeuforward.org/content/ProblemSetter-P9Dc3q6C

// Input : board = [["A", "B", "C", "E"] , ["S", "F", "C", "S"] , ["A", "D", "E", "E"]] , word = "SEE"

// Output : true

// Explanation : The word is coloured in yellow.


https://static.takeuforward.org/content/ProblemSetter-Q0bcgifi


// Input : board = [["A", "B", "C", "E"] , ["S", "F", "C", "S"] , ["A", "D", "E", "E"]] , word = "ABCB"

// Output:
// true
// false

// Submit
// Constraints:
// n = board.length
// m = board[i].length
// 1 <= n, m <=6
// 1 <= word.length <= 15
// board and word consist of only lowercase and uppercase English letters.

// Hint 1
// Start at every cell in the grid and try to match the first character of word. If a match is found, recursively explore the neighboring cells to match the subsequent characters. Mark the current cell as visited (e.g., by modifying its value temporarily) to prevent revisiting it in the same path.

// Hint 2
// If the current index of the word equals its length, it means the word is successfully found. If the current cell does not match the expected character or goes out of bounds, backtrack immediately.




https://static.takeuforward.org/premium/Recursion/FAQs%20Hard/Word%20Search/-PhGSJfSh



class Solution {
    // Helper function to check if the word exists starting from cell (i, j)
    func(board, i, j, word, k) {
        // If all characters of the word are found
        if (k === word.length) {
            return true;
        }
        // Boundary conditions and character mismatch check
        if (i < 0 || j < 0 || i >= board.length || j >= board[0].length || word[k] !== board[i][j]) {
            return false;
        }

        // Temporarily mark the cell as visited
        let temp = board[i][j];
        board[i][j] = ' ';

        // Check all four possible directions (down, up, right, left)
        let ans = this.func(board, i + 1, j, word, k + 1) ||
                  this.func(board, i - 1, j, word, k + 1) ||
                  this.func(board, i, j + 1, word, k + 1) ||
                  this.func(board, i, j - 1, word, k + 1);

        // Restore the original character in the cell
        board[i][j] = temp;
        
        return ans;
    }

    // Main function to check if the word exists in the board
    exist(board, word) {
        // Iterate through each cell in the board
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[0].length; j++) {
                // If the first character matches, start the search
                if (board[i][j] === word[0]) {
                    // If the word is found, return true
                    if (this.func(board, i, j, word, 0)) {
                        return true;
                    }
                }
            }
        }
        // If the word is not found, return false
        return false;
    }
}

// Main function to test the solution
const solution = new Solution();
const board = [
    ['A', 'B', 'C', 'E'],
    ['S', 'F', 'C', 'S'],
    ['A', 'D', 'E', 'E']
];
const word = "ABCCED";

if (solution.exist(board, word)) {
    console.log("Word found!");
} else {
    console.log("Word not found!");
}


// Complexity Analysis
// Time Complexity : O(N * M * 4^L) where N is rows, M is columns and L is the word length; recursive search through board.

// Space Complexity : O(L) due to recursive call stack depth, where L is the length of the word.
