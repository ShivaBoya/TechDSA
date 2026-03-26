// Flood fill algorithm
// 100
// Medium
// Companies
// Hint
// IFQ
// An image is represented by a 2-D array of integers, each integer representing the pixel value of the image. Given a coordinate (sr, sc) representing the starting pixel (row and column) of the flood fill, and a pixel value newColor, "flood fill" the image.



// To perform a flood fill, consider the starting pixel, plus any pixels connected 4-directionally to the starting pixel of the same colour as the starting pixel, plus any pixels connected 4-directionally to those pixels (also with the same colour as the starting pixel), and so on. Replace the colour of all of the aforementioned pixels with the newColor.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-1vytgU1a
// Input: image = [ [1, 1, 1], [1, 1, 0], [1, 0, 1] ], sr = 1, sc = 1, newColor = 2

// Output: [ [2, 2, 2], [2, 2, 0], [2, 0, 1] ]

// Explanation: From the center of the image with position (sr, sc) = (1, 1) (i.e., the red pixel), all pixels connected by a path of the same color as the starting pixel (i.e., the blue pixels) are colored with the new color.

// Note the bottom corner is not colored 2, because it is not 4-directionally connected to the starting pixel.

// Input: image = [ [0, 1, 0], [1, 1, 0], [0, 0, 1] ], sr = 2, sc = 2, newColor = 3

// Output: [ [0, 1, 0], [1, 1, 0], [0, 0, 3] ]

// Explanation: Starting from the pixel at position (2, 2) (i.e., the blue pixel), we flood fill all adjacent pixels that have the same color as the starting pixel. In this case, only the pixel at position (2, 2) itself is of the same color. So, only that pixel gets colored with the new color, resulting in the updated image.

// Input: image = [ [1, 1, 1], [1, 1, 0], [1, 0, 1] ], sr = 1, sc = 1, newColor = 0

// Output:
// [ [0, 0, 0], [0, 0, 0], [0, 0, 0] ]
// [ [0, 0, 0], [0, 0, 0], [1, 0, 1] ]
// [ [0, 0, 0], [0, 0, 0], [1, 0, 0] ]
// [ [0, 0, 0], [0, 0, 0], [0, 0, 1] ]

// Submit
// Constraints:
// ·  n == image.length

// ·  m == image[i].length

// ·  1 <= m, n <= 50

// ·  0 <= image[i][j], color < 216

// ·  0 <= sr < n

// ·  0 <= sc < m


// Hint 1
// "Start from (sr, sc), recursively explore all 4-connected pixels with the same color. Change their color to newColor and continue the process. Base Case: If a pixel is out of bounds or has a different color, stop."

// Hint 2
// "Instead of recursion, use a queue (FIFO order) to iteratively process all pixels level by level. This avoids stack overflow issues in very large images where recursion depth might be too high."

https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/1.png-crvY4jWe
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/2.png-CxT1PCRn
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/3.png-X8QTTzNr
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/4.png-unvwQ3YQ
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/5.png-Wx-5F72b
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/6.png-WIgPx-Hv
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/7.png-Y8VrwINx
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/8.png-Y-btuOE0
https://static.takeuforward.org/premium/Graphs/Traversal%20Problems/Flood%20fill%20algorithm/9.png-n6p_8Wh3
class Solution {
    constructor() {
        // delRow and delCol for neighbors
        this.delRow = [-1, 0, 1, 0];
        this.delCol = [0, 1, 0, -1];
    }
    
    isValid(i, j, n, m) {
        // Return false if pixel is invalid
        if (i < 0 || i >= n) return false;
        if (j < 0 || j >= m) return false;
        // Return true if pixel is valid
        return true;
    }
    
    dfs(row, col, ans, image, newColor, iniColor) {
        // color with new color
        ans[row][col] = newColor;
        
        // Getting the dimensions of image
        const n = image.length;
        const m = image[0].length;
        
        // Traverse the 4 neighbors
        for (let i = 0; i < 4; i++) {
            // Coordinates of new pixel
            const nrow = row + this.delRow[i];
            const ncol = col + this.delCol[i];
            
            // check for valid, unvisited pixels
            // having same initial color
            if (this.isValid(nrow, ncol, n, m) 
                && image[nrow][ncol] == iniColor 
                && ans[nrow][ncol] != newColor ) {
                    
                // Recursively perform DFS
                this.dfs(nrow, ncol, ans, image, newColor, iniColor);
            }
        }
    }
    
    floodFill(image, sr, sc, newColor) {
        // Store initial color
        const iniColor = image[sr][sc];
        
        // To store the updated image
        const ans = image.map(row => row.slice());
        
        // Start DFS traversal from start cell
        this.dfs(sr, sc, ans, image, newColor, iniColor);
        
        // Return the answer image
        return ans;
    }
}

// Testing the function
const image = [
    [1, 1, 1],
    [1, 1, 0],
    [1, 0, 1]
];
const sr = 1, sc = 1;
const newColor = 2;

const sol = new Solution();
const ans = sol.floodFill(image, sr, sc, newColor);

console.log("Image after performing flood fill algorithm:\n");
ans.forEach(row => {
    console.log(row.join(" "));
});



// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of image)

// In the worst case, all the pixel will have same color, DFS call will be made for (N*M) nodes.
// For every pixel, its four neighbors are traversed, taking O(4*N*M) time.
// Space Complexity: O(N*M)

// Extra space for new image takes O(N*M) space.
// Recusive stack space for DFS calls will take at most O(N*M) space.
