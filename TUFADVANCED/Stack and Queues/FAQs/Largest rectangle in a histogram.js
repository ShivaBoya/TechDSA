// Largest rectangle in a histogram
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array of integers heights representing the histogram's bar height where the width of each bar is 1 return the area of the largest rectangle in the histogram.


// Examples:
// Input: heights = [2, 1, 5, 6, 2, 3]
https://static.takeuforward.org/content/ProblemSetter-UDZmhgUB


// Output: 10



// Explanation: The largest rectangle is highlighted, which has an area of 5*2 = 10 units.

// Input: heights = [3, 5, 1, 7, 5, 9]



// Output: 15



// Explanation: The largest rectangle has an area of 5*3 = 15 units.

// Input: heights = [2,4]

// Output:
// 8
// 2
// 6
// 4

// Submit
// Constraints:
//   1 <= heights.length <= 105
//   0 <= heights[i] <= 104

// Hint 1
// Using Monotonic Stack, Use a monotonic increasing stack to efficiently find the next smaller element on the left and right for each bar. Compute width using nearest smaller elements and calculate the max area.

// Hint 2
// Using Divide and Conquer Find the smallest bar, use it as a partition, and recursively compute the max rectangle in left and right segments.





//Brute
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/1.png-BgrBSYtb
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/2.png-5liUJ6Y5
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/3.png-Moo9AXzO
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/4.png-6YMLhbLv
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/5.png-pw-z59mh
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/6.png-CATCApQ7
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/7.png-sA4Bs9Ku
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/8.png-JsjTcOok


class Solution {
    /* Function to find the indices of 
    next smaller elements */
    findNSE(arr) {
        
        // Size of array
        let n = arr.length;
        
        // To store the answer
        let ans = new Array(n);
        
        // Stack 
        let st = [];
        
        // Start traversing from the back
        for(let i = n - 1; i >= 0; i--) {
            
            // Get the current element
            let currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            element is not the smaller element */
            while(st.length && 
                  arr[st[st.length - 1]] >= arr[i]){
                st.pop();
            }
            
            // Update the answer
            ans[i] = st.length ? st[st.length - 1] : n;
            
            /* Push the index of current 
            element in the stack */
            st.push(i);
        }
        
        // Return the answer
        return ans;
    }
    
    /* Function to find the indices of 
    previous smaller elements */
    findPSE(arr) {
        
        // Size of array
        let n = arr.length;
        
        // To store the answer
        let ans = new Array(n);
        
        // Stack 
        let st = [];
        
        // Traverse on the array
        for(let i = 0; i < n; i++) {
            
            // Get the current element
            let currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            elements is not the smaller element */
            while(st.length && 
                  arr[st[st.length - 1]] >= arr[i]){
                st.pop();
            }
            
            // Update the answer
            ans[i] = st.length ? st[st.length - 1] : -1;
            
            /* Push the index of current 
            element in the stack */
            st.push(i);
        }
        
        // Return the answer
        return ans;
    }
    
    // Function to find the largest rectangle area
    largestRectangleArea(heights) {
        
        /* Determine the next and 
        previous smaller elements */
        let nse = this.findNSE(heights);
        let pse = this.findPSE(heights);
        
        // To store largest area
        let largestArea = 0;
        
        // To store current area
        let area = 0;
        
        // Traverse on the array
        for(let i = 0; i < heights.length; i++) {
            
            // Calculate current area
            area = heights[i] * (nse[i]-pse[i]-1);
            
            // Update largest area
            largestArea = Math.max(largestArea, area);
        }
        
        // Return largest area found
        return largestArea;
    }
}

// Example usage
const heights = [2, 1, 5, 6, 2, 3];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to find the largest rectangle area
const ans = sol.largestRectangleArea(heights);

console.log("The largest rectangle area is:", ans);



// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of the given array)

// Precomputing PSE and NSE arrays take O(2N) time each.
// Traversing the given histogram once to find the maximum area takes O(N) time.
// Space Complexity: O(N)

// Finding the PSE and NSE arrays uses stack that takes O(N) space each.
// Storing the PSE and NSE arrays take O(N) space each.




//Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/1.png-mk3E_3N1
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/2.png-dYLkPx6K
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/3.png-X9z4Q39S
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/4.png-Y3R6RQvG
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Largest%20rectangle%20in%20a%20histogram/5.png-I1BPDxKZ




class Solution {
    // Function to find the largest rectangle area
    largestRectangleArea(heights) {
        let n = heights.length; // Size of array
        
        // Stack 
        let st = [];
        
        // To store largest area
        let largestArea = 0;
        
        // To store current area
        let area;
        
        /* To store the indices of next and 
        previous smaller elements */
        let nse, pse;
        
        // Traverse on the array
        for(let i = 0; i < n; i++) {
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            elements is not the smaller element */
            while(st.length && 
                  heights[st[st.length - 1]] >= heights[i]) {
                
                // Get the index of top of stack
                let ind = st.pop();
                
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
            let ind = st.pop();
            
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
}

// Example usage
const heights = [2, 1, 5, 6, 2, 3];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to find the largest rectangle area
const ans = sol.largestRectangleArea(heights);

console.log("The largest rectangle area is:", ans);



// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of the given array)

// Traversing all the elements of array takes O(N) time.
// All the elements are pushed in and popped out from the stack once taking O(N) time.
// Space Complexity: O(N)
// The stack space used to find the previous smaller element during traversal can go up to O(N).
