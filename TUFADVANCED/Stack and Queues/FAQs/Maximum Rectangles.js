// Maximum Rectangles
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a m x n binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.


// Examples:
// Input: matrix = [[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]

// Output: 6

// Explanation: The highlighted part depicts the rectangle with the largest area i.e. 6.

https://static.takeuforward.org/content/ProblemSetter-FFzhyYF9

// Input : matrix = [[1]] 

// Output: 1 

// Explanation: In this case, there is only one rectangle with area 1.

// Input: matrix = [[1, 0, 1, 0, 0], [1, 0, 1, 1, 1]]

// Output:
// 3
// 6
// 2
// 1

// Submit
// Constraints:
//   1<=n,m<=1000
//   0<=matrix[i][j]<=1

// Hint 1
// Convert each row into a histogram For each row i, compute a heights array, where: heights[j]=heights[j]+1if matrix[i][j]=1, else 0 This transforms each row into a histogram where heights represent consecutive 1s.

// Hint 2
// Apply the Largest Rectangle in Histogram algorithm. Use monotonic stack to compute maximum rectangular area row-wise. Track the maximum area across all rows.
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Maximum%20Rectangles/1.png-wZWU_NTZ
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Maximum%20Rectangles/2.png-BO4iTqZT
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Maximum%20Rectangles/3.png-prthgbh7
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Maximum%20Rectangles/4.png-T1rD1B77
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Maximum%20Rectangles/5.png-6GWK0BAM


class Solution {
    // Function to find the largest rectangle area
    largestRectangleArea(heights) {
        
        const n = heights.length; // Size of array
        
        // Stack 
        const st = [];
        
        // To store largest area
        let largestArea = 0;
        
        // To store current area
        let area;
        
        /* To store the indices of next 
        and previous smaller elements */
        let nse, pse;
        
        // Traverse on the array
        for(let i = 0; i < n; i++) {
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            elements is not the smaller element */
            while(st.length && 
                  heights[st[st.length - 1]] >= heights[i]){
                      
                // Get the index of top of stack
                const ind = st.pop();
                
                /* Update the index of 
                previous smaller element */
                pse = st.length ? st[st.length - 1] : -1;
                
                /* Next smaller element index for 
                the popped element is current index */
                nse = i;
                
                // Calculate the area of the popped element
                area = heights[ind] * (nse - pse - 1);
                
                // Update the maximum area
                largestArea = Math.max(largestArea, area);
            }
            
            // Push the current index in stack
            st.push(i);
        }
        
        // For elements that are not popped from stack
        while(st.length) {
            
            // NSE for such elements is size of array
            nse = n;
            
            // Get the index of top of stack
            const ind = st.pop();
            
            // Update the previous smaller element
            pse = st.length ? st[st.length - 1] : -1;
            
            // Calculate the area of the popped element
            area = heights[ind] * (nse - pse - 1);
            
            // Update the maximum area
            largestArea = Math.max(largestArea, area);
        }
        
        // Return largest area found
        return largestArea;
    }
    
    /* Function to find the largest 
    rectangle area containing all 1s */ 
    maximalAreaOfSubMatrixOfAll1(matrix){
        
        // Determine the size of matrix
        const n = matrix.length;
        const m = matrix[0].length;
        
        /* Prefix sum matric to store heights 
        for different ground levels */
        const prefixSum = Array.from(
            { length: n }, 
            () => Array(m).fill(0)
        );
        
        // Fill up the prefix sum matrix column wise
        for(let j = 0; j < m; j++) {
            let sum = 0;
            
            for(let i = 0; i < n; i++) {
                sum += matrix[i][j];
                
                // If there is no base present
                if(matrix[i][j] == 0) {
                    prefixSum[i][j] = 0;
                    sum = 0;
                } else {
                    // Store the height
                    prefixSum[i][j] = sum;
                }
            }
        }
        
        // To store the maximum area
        let maxArea = 0;
        
        // Traverse for different levels of ground
        for(let i = 0; i < n; i++) {
            
            // Get the largest area for current level
            const area = this.largestRectangleArea(prefixSum[i]);
            
            // Update the maximum area
            maxArea = Math.max(area, maxArea);
        }
        
        // Return the maximum area
        return maxArea;
    }
}

// Main code
const matrix = [
    [1, 0, 1, 0, 0], 
    [1, 0, 1, 1, 1], 
    [1, 1, 1, 1, 1], 
    [1, 0, 0, 1, 0]
];

/* Creating an instance of Solution class */
const sol = new Solution(); 

/* Function call to find the largest 
rectangle area containing all 1s */
const ans = sol.maximalAreaOfSubMatrixOfAll1(matrix);

console.log("The largest rectangle area containing all 1s is:", ans);




// Complexity Analysis:
// Time Complexity: O(N*M) (where N and M are the dimensions of the given matrix)

// Filling the prefix sum matrix takes O(N*M) time.
// Every row (of length M) is treated as a histogram for which the largest histogram is found in linear(O(2*M)) time taking overall O(N*M) time.
// Space Complexity: O(N*M)

// The prefix sum array takes up O(N*M) space.
// Finding the largest rectangle in each histogram (of length M) takes O(M) space due to stack.
