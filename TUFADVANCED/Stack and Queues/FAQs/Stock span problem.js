// Stock span problem
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array arr of size n, where each element arr[i] represents the stock price on day i. Calculate the span of stock prices for each day.



// The span Si for a specific day i is defined as the maximum number of consecutive previous days (including the current day) for which the stock price was less than or equal to the price on day i.


// Examples:
// Input: n = 7, arr = [120, 100, 60, 80, 90, 110, 115]

// Output: 1 1 1 2 3 5 6

// Explanation:

// Traversing the given input span:

// 120 is greater than or equal to 120 and there are no more elements behind it so the span is 1,

// 100 is greater than or equal to 100 and smaller than 120 so the span is 1,

// 60 is greater than or equal to 60 and smaller than 100 so the span is 1,

// 80 is greater than or equal to 60, 80 and smaller than 100 so the span is 2,

// 90 is greater than or equal to 60, 80, 90 and smaller than 100 so the span is 3,

// 110 is greater than or equal to 60, 80, 90, 100, 110 and smaller than 120 so the span is 5,

// 115 is greater than or equal to all previous elements and smaller than 120 so the span is 6.

// Hence the output will be 1 1 1 2 3 5 6.

// Input: n = 6, arr = [15, 13, 12, 14, 16, 20]

// Output: 1 1 1 3 5 6

// Explanation:

// Traversing the given input span:

// 15 is greater than or equal to 15 and there are no more elements behind it, so the span is 1.

// 13 is smaller than 15, so the span is 1.

// 12 is smaller than 13, so the span is 1.

// 14 is greater than or equal to 12 and 13, but smaller than 15, so the span is 3 (days with values 12, 13, and 14).

// 16 is greater than or equal to 14, 12, 13, and 15, so the span is 5.

// 20 is greater than or equal to all previous elements, so the span is 6.

// Hence the output will be 1 1 1 3 5 6.

// Input: n = 8, arr = [30, 20, 25, 28, 27, 29, 35, 40]

// Output:
// 1 1 2 3 3 6 7 8
// 1 1 2 3 3 5 7 8
// 1 1 3 3 3 5 7 8
// 1 1 2 3 1 5 7 8

// Submit
// Constraints:
// 1 ≤ n ≤ 105
// 1 ≤ arr[i] ≤ 109

// Hint 1
// A brute-force approach would iterate over all previous days for each i and check how many consecutive days satisfy the condition, leading to O(n²) complexity, which is inefficient for large n.

// Hint 2
// Use a Monotonic Decreasing Stack to efficiently find the previous smaller element. Maintain a stack of indices where prices are in decreasing order. For each day i, pop elements from the stack until a smaller price is found, and calculate the span as: S i =i−previous smaller index Push the current index onto the stack.








//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/1.png-nJAlMPC4
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/2.png-l5Y38jSR
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/3.png-IofmbQH_
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/4.png-9AUUkaLc
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/5.png-MnEIvM7Y


class Solution {
    // Function to find the span of stock prices for each day
    stockSpan(arr, n) {
        
        // To store the answer
        let ans = new Array(n);
        
        // Traverse on the array
        for (let i = 0; i < n; i++) {
            
            // To store the current span of stocks
            let currSpan = 0;
            
            // Traversing backwards to find stock span
            for (let j = i; j >= 0; j--) {
            
                // Update stock span
                if (arr[j] <= arr[i]) {
                    currSpan++;
                }
                
                // Else break out from loop
                else break;
            }
            
            // Store the current span
            ans[i] = currSpan;
        }
        
        // Return the result
        return ans;
    }
}

// Main code
const n = 7;
const arr = [120, 100, 60, 80, 90, 110, 115];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to find the span 
of stock prices for each day */
const ans = sol.stockSpan(arr, n);

console.log("The span of stock prices is:", ans.join(" "));



// Complexity Analysis:
// Time Complexity: O(N2) (where N is the length of given array)
// Using two nested loops.

// Space Complexity: O(1)
// Using only a couple of variables.




//Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/1.png-B1HIa8Ch
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Stock%20span%20problem/2.png-l-Wnxc0a



class Solution {
    /* Function to find the indices of previous 
    greater element for each element in the array */
    findPGE(arr) {
        
        const n = arr.length; // size of array
        
        // To store the previous greater elements
        const ans = new Array(n).fill(0);
        
        // Stack to get elements in LIFO fashion
        const st = [];
        
        // Start traversing from the front
        for (let i = 0; i < n; i++) {
            
            // Get the current element
            const currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            element is not the greater element */
            while (st.length && arr[st[st.length - 1]] <= currEle) {
                st.pop();
            }
            
            /* If the greater element is not 
            found, stack will be empty */
            if (st.length === 0) 
                ans[i] = -1;
                
            // Else store the answer
            else 
                ans[i] = st[st.length - 1];
            
            // Push the current index in the stack 
            st.push(i);
        }
        
        // Return the result
        return ans;
    }
    
    // Function to find the span of stock prices for each day
    stockSpan(arr, n) {
        
        // Get the indices of previous greater elements
        const PGE = this.findPGE(arr);
        
        // To store the answer
        const ans = new Array(n).fill(0);
        
        // Compute the result
        for (let i = 0; i < n; i++) {
            ans[i] = i - PGE[i];
        }
        
        // Return the result
        return ans;
    }
}

// Main code
const n = 7;
const arr = [120, 100, 60, 80, 90, 110, 115];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to find the span 
of stock prices for each day */
const ans = sol.stockSpan(arr, n);

console.log("The span of stock prices is:", ans.join(" "));




// Complexity Analysis:
// Time Complexity: O(N)

// Finding the indices of previous greater elements takes O(N) time.
// Traversing the array once to find the stock span taking O(N) time.
// Space Complexity: O(N)
// The stack space used to find the previous greater elements can go up to O(N) in the worst case.
