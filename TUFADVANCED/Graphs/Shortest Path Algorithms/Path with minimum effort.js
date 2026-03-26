// Path with minimum effort
// 100
// Hard
// Companies
// Hint
// IFQ
// A hiker is preparing for an upcoming hike. Given heights, a 2D array of size rows x columns, where heights[row][col] represents the height of the cell (row, col). The hiker is situated in the top-left cell, (0, 0), and hopes to travel to the bottom-right cell, (rows-1, columns-1) (i.e.,0-indexed). He can move up, down, left, or right. He wishes to find a route that requires the minimum effort.



// A route's effort is the maximum absolute difference in heights between two consecutive cells of the route.


// Examples:
// Input: heights = [[1,2,2],[3,8,2],[5,3,5]]

// Output: 2

// Explanation: The route of [1,3,5,3,5] has a maximum absolute difference of 2 in consecutive cells. This is better than the route of [1,2,2,2,5], where the maximum absolute difference is 3.

// Input: heights = [[1,2,3],[3,8,4],[5,3,5]]

// Output: 1

// Explanation: The route of [1,2,3,4,5] has a maximum absolute difference of 1 in consecutive cells, which is better than route [1,3,5,3,5].

// Input: heights = [[1,2,1,1,1],[1,2,1,2,1],[1,2,1,2,1],[1,2,1,2,1],[1,1,1,2,1]]

// Output:
// 1
// 0
// 2
// 3

// Submit
// Constraints:
// rows == heights.length
// columns == heights[i].length
// 1 <= rows, columns <= 100
// 1 <= heights[i][j] <= 106

// Similar Problems

// Hint 1
// Use a min-heap (priority queue) where each entry contains (effort, row, col), prioritizing smaller efforts. Maintain a minEffort[][] matrix initialized to ∞, where minEffort[r][c] stores the smallest effort required to reach cell (r, c).

// Hint 2
// "Start at (0,0) with effort 0, and use Dijkstra’s relaxation technique to update neighboring cells, pushing valid lower-effort paths into the heap. Once (rows-1, columns-1) is reached, return the



https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Path%20with%20minimum%20effort/sdfas.png-q7aSqVd1
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Path%20with%20minimum%20effort/fad.png-O-DFVikl
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Path%20with%20minimum%20effort/fdsaf.png-K-CvffJR





// Min-Heap Class implementation
class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Insert a new value into the heap
    push(val) {
        this.heap.push(val);
        this.bubbleUp();
    }

    // Remove and return the smallest value from the heap
    pop() {
        if (this.size() === 1) return this.heap.pop();
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown();
        return min;
    }

    // Return the smallest value from the heap
    peek() {
        return this.heap[0];
    }

    // Return the number of elements in the heap
    size() {
        return this.heap.length;
    }

    // Bubble up the newly added value to maintain heap property
    bubbleUp() {
        let index = this.heap.length - 1;
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[index][0] >= this.heap[parentIndex][0]) break;
            [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
            index = parentIndex;
        }
    }

    // Bubble down the top value to maintain heap property
    bubbleDown() {
        let index = 0;
        const length = this.heap.length;
        const element = this.heap[0];
        while (true) {
            let leftChildIndex = 2 * index + 1;
            let rightChildIndex = 2 * index + 2;
            let leftChild, rightChild;
            let swapIndex = null;

            if (leftChildIndex < length) {
                leftChild = this.heap[leftChildIndex];
                if (leftChild[0] < element[0]) {
                    swapIndex = leftChildIndex;
                }
            }
            if (rightChildIndex < length) {
                rightChild = this.heap[rightChildIndex];
                if (
                    (swapIndex === null && rightChild[0] < element[0]) ||
                    (swapIndex !== null && rightChild[0] < leftChild[0])
                ) {
                    swapIndex = rightChildIndex;
                }
            }
            if (swapIndex === null) break;
            this.heap[index] = this.heap[swapIndex];
            this.heap[swapIndex] = element;
            index = swapIndex;
        }
    }
}

class Solution {
    constructor() {
        // Delta row and column array
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, -1, 0, 1];
    }

    // Function to check if a cell is valid
    isValid(row, col, n, m) {
        // Return false if the cell is invalid
        if (row < 0 || row >= n) return false;
        if (col < 0 || col >= m) return false;

        // Return true if the cell is valid
        return true;
    }

    /* Function to determine minimum efforts 
    to go from top-left to bottom-right */
    MinimumEffort(heights) {
        // Get the dimensions of grid
        const n = heights.length;
        const m = heights[0].length;

        // To store maximum difference
        const maxDiff = Array.from(
            { length: n }, 
            () => Array(m).fill(Infinity)
        );

        /* Min-Heap storing the pair: 
        {diff, {row of cell, column of cell}} */
        const pq = new MinHeap();

        // Mark the initial position as 0
        maxDiff[0][0] = 0;

        // Push the starting cell to min-heap
        pq.push([0, 0, 0]);

        // Until the min-heap is not empty
        while (pq.size() > 0) {
            /* Get the cell with minimum 
            difference (effort) */
            const [diff, row, col] = pq.pop();

            /* If the destination cell is reached, 
            return the difference */
            if (row === n - 1 && col === m - 1)
                return diff;

            // Traverse its neighbors
            for (let i = 0; i < 4; i++) {
                /* Get the coordinates 
                of neighboring cell */
                const newRow = row + this.delRow[i];
                const newCol = col + this.delCol[i];

                // Check if the cell is valid
                if (this.isValid(newRow, newCol, n, m)) {
                    /* Get the current difference 
                    in heights of cells */
                    const currDiff = 
                    Math.abs(heights[newRow][newCol] - heights[row][col]);

                    /* Check if the current difference is 
                    less than earlier known difference */
                    if (Math.max(currDiff, diff) < 
                        maxDiff[newRow][newCol]) {
                        // Store the current difference
                        maxDiff[newRow][newCol] = 
                            Math.max(currDiff, diff);

                        // Add the new pair found in the min-heap
                        pq.push(
                            [Math.max(currDiff, diff), 
                                newRow, newCol]
                            );
                    }
                }
            }
        }

        // Return -1
        return -1;
    }
}

// Example usage
const heights = [
    [1, 2, 2],
    [3, 8, 2],
    [5, 3, 5]
];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to determine minimum efforts 
to go from top-left to bottom-right */
const ans = sol.MinimumEffort(heights);

// Output
console.log(`The minimum efforts required to go from cell (0,0) to cell (row-1, col-1) is: ${ans}`);



// Complexity Analysis:
// Time Complexity: O(N*M*log(N*M))

// The algorithm processes each cell and explores its neighbors using a priority queue taking O(4*N*M) time.
// The priority queue operations (insertion and extraction) are logarithmic in nature making overall complexity as O(4*N*M*log(N*M)).
// Space Complexity: O(N*M)

// Matrix to store maximum differences for each cell takes O(N*M) space.
// Priority queue will store N*M elements in worst case contributing to O(N*M) space.
