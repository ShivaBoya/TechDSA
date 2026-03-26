// Sliding Window Maximum
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array of integers arr, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window.


// Examples:
// Input: arr = [4, 0, -1, 3, 5, 3, 6, 8], k = 3

// Output: [4, 3, 5, 5, 6, 8]

// Explanation: 



// Window position          Max

// ------------------------     -----

// [4 0 -1] 3 5 3 6 8      4

//  4 [0 -1 3] 5 3 6 8      3

//  4 0 [-1 3 5] 3 6 8      5

//  4 0 -1 [3 5 3] 6 8      5

//  4 0 -1 3 [5 3 6] 8      6

//  4 0 -1 3 5 [3 6 8]     8



// For each window of size k=3, we find the maximum element in the window and add it to our output array.

// Input: arr = [20, 25], k = 2

// Output: [25]

// Explanation: There’s just one window of size 2 that is possible and the maximum of the two elements is our answer.

// Input: arr = [1, 3, -1, -3, 5, 3, 6, 7], k = 3

// Output:
// [3, 3, 5, 6, 6, 7]
// [3, 3, 5, 5, 6, 7]
// [3, 3, 3, 5, 6, 7]
// [3, 3, 5, 5, 7, 7]

// Submit
// Constraints:
// 1 <= arr.length <= 105
// -104 <= arr[i] <= 104
// 1 <= k <= arr.length

// Similar Problems

// Hint 1
// Deque-based solution is Maintain a monotonic decreasing deque (stores indices). The front of the deque always holds the max. Remove elements not within the current window. Remove smaller elements before inserting a new element.

// Hint 2
// Max Heap-based solution Maintain a Max Heap (priority queue) of size k. Extract max at each step, ensuring only valid elements remain.






//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/1.png-nAp-VXHC
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/2.png-M1sI3RV1
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/3.png-B2u6YiwY
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/4.png--s_TDiPb
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/5.png-eSAcIy-r
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/6.png-o18lCHXm
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/8.png-MiFqNK6L






class Solution {
    // Function to get the maximum sliding window
    maxSlidingWindow(arr, k) {
        
        let n = arr.length; // Size of array
        
        // To store the answer
        let ans = [];
        
        /* Traverse on the arrary 
        for valid window */
        for(let i = 0; i <= n - k; i++) {
            
            // To store the maximum of the window
            let maxi = arr[i];
            
            // Traverse the window
            for(let j = i; j < i + k; j++) {
                // Update the maximum
                maxi = Math.max(maxi, arr[j]);
            }
            
            // Add the maximum to the result
            ans.push(maxi);
        }
        
        // Return the stored result
        return ans;
    }
}

let arr = [4, 0, -1, 3, 5, 3, 6, 8];
let k = 3;

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to get the
maximum sliding window */
let ans = sol.maxSlidingWindow(arr, k);

console.log("The maximum elements in the sliding window are: ");
for(let num of ans) {
    console.log(num + " ");
}


// Complexity Analysis:
// Time Complexity: O((N-K)*K) (where N is the size of given array)
// Using two nested loops.

// Space Complexity: O(N-K)
// Due to the size taken to return the answer.



//Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/1.png-AXrSPuv5
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/2.png-hhGBuKP5
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/3.png-T5kyvP1o
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/4.png-Zo8F23dq
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/5.png-IybNEmyX
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/6.png-1wAwO5x8
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Sliding%20Window%20Maximum/7.png-1x13rkfR





class Solution {
    // Function to get the maximum sliding window
    maxSlidingWindow(arr, k) {
        
        const n = arr.length; // Size of array
        
        // To store the answer
        const ans = [];
        
        // Deque data structure
        const dq = [];
        
        // Traverse the array
        for (let i = 0; i < n; i++) {
            
            // Update deque to maintain current window
            if (dq.length && dq[0] <= (i - k)) {
                dq.shift();
            }
            
            /* Maintain the monotonic (decreasing) 
            order of elements in deque */
            while (dq.length && arr[dq[dq.length - 1]] <= arr[i]) {
                dq.pop();
            }
            
            // Add current element's index to the deque
            dq.push(i);
            
            /* Store the maximum element from 
            the first window possible */
            if (i >= (k - 1)) {
                ans.push(arr[dq[0]]);
            }
        }
        
        // Return the stored result
        return ans;
    }
}

// Array and window size
const arr = [4, 0, -1, 3, 5, 3, 6, 8];
const k = 3;

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to get the
maximum sliding window */
const ans = sol.maxSlidingWindow(arr, k);

console.log("The maximum elements in the sliding window are:", ans);




// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of given array)

// The array is traversed once taking O(N) time.
// In the worst-case, each element is pushed in and popped out from deque only once taking O(N) time.
// Space Complexity: O(N-K) + O(K)

// The deque will store K elements at maximum, taking O(K) time.
// The result list stores N-K+1 maximums taking O(N-K) space.