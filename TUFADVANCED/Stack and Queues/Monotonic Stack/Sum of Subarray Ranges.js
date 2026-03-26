// Sum of Subarray Ranges
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an integer array nums, determine the range of a subarray, defined as the difference between the largest and smallest elements within the subarray. Calculate and return the sum of all subarray ranges of nums.



// A subarray is defined as a contiguous, non-empty sequence of elements within the array.


// Examples:
// Input: nums = [1, 2, 3]

// Output: 4

// Explanation: The 6 subarrays of nums are the following:

// [1], range = largest - smallest = 1 - 1 = 0 

// [2], range = 2 - 2 = 0

// [3], range = 3 - 3 = 0

// [1,2], range = 2 - 1 = 1

// [2,3], range = 3 - 2 = 1

// [1,2,3], range = 3 - 1 = 2

// So the sum of all ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.

// Input: nums = [1, 3, 3]

// Output: 4

// Explanation: The 6 subarrays of nums are the following:

// [1], range = largest - smallest = 1 - 1 = 0

// [3], range = 3 - 3 = 0

// [3], range = 3 - 3 = 0

// [1,3], range = 3 - 1 = 2

// [3,3], range = 3 - 3 = 0

// [1,3,3], range = 3 - 1 = 2

// So the sum of all ranges is 0 + 0 + 0 + 2 + 0 + 2 = 4.

// Input: nums = [4, -2, -3, 4, 1]

// Output:
// 49
// 60
// 55
// 59

// Submit
// Constraints:
// ·  1 <= nums.length <= 1000

// ·  -109 <= nums[i] <= 109


// Similar Problems

// Hint 1
// Use two monotonic stacks. One to track next greater elements (for maximum contribution). Another to track next smaller elements (for minimum contribution).

// Hint 2
// Compute Left bound and Right Bound. The result is the difference between sum of maximum - minimum contributions






//Brute


https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Ranges/illustration-IrIOogFG


class Solution {

    /* Function to find the sum of 
    subarray ranges in each subarray */
    subArrayRanges(arr) {
        
        // Size of array
        const n = arr.length;
        
        // To store the sum
        let sum = 0;
        
        // Traverse on the array
        for (let i = 0; i < n; i++) {
            
            // To store the smallest value of subarray
            let smallest = arr[i];
            
            // To store the largest value of subarray
            let largest = arr[i];
            
            /* Nested loop to get all 
            subarrays starting from index i */
            for (let j = i; j < n; j++) {
                
                // Update the smallest value
                smallest = Math.min(smallest, arr[j]);
                
                // Update the largest value
                largest = Math.max(largest, arr[j]);
                
                // Update the sum
                sum += (largest - smallest);
            }
        }
        
        // Return the computed sum
        return sum;
    }
}

// Main function to test the solution
const arr = [1, 2, 3];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to find the sum of 
subarray ranges in each subarray */
const ans = sol.subArrayRanges(arr);

console.log("The sum of subarray ranges is:", ans);


// Complexity Analysis:
// Time Complexity: O(N2) (where N is the size of the array)
// Using two nested loops.

// Space Complexity: O(1)
// Using only a couple of variables.



//Optimall


https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Ranges/1.png-brf3BQEi
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Ranges/2.png-y9SGKpij
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Ranges/3.png-_09xC0mI

class Solution {
    
    /* Function to find the indices of 
    next smaller elements */
    findNSE(arr) {
        
        // Size of array
        const n = arr.length;
        
        // To store the answer
        const ans = new Array(n).fill(0);
        
        // Stack 
        const st = [];
        
        // Start traversing from the back
        for (let i = n - 1; i >= 0; i--) {
            
            // Get the current element
            const currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            element is not the smaller element */
            while (st.length > 0 && arr[st[st.length - 1]] >= currEle) {
                st.pop();
            }
            
            // Update the answer
            ans[i] = st.length > 0 ? st[st.length - 1] : n;
            
            /* Push the index of current 
            element in the stack */
            st.push(i);
        }
        
        // Return the answer
        return ans;
    }
    
    /* Function to find the indices of 
    next greater elements */
    findNGE(arr) {
        
        // Size of array
        const n = arr.length;
        
        // To store the answer
        const ans = new Array(n).fill(0);
        
        // Stack 
        const st = [];
        
        // Start traversing from the back
        for (let i = n - 1; i >= 0; i--) {
            
            // Get the current element
            const currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            element is not the greater element */
            while (st.length > 0 && arr[st[st.length - 1]] <= currEle) {
                st.pop();
            }
            
            // Update the answer
            ans[i] = st.length > 0 ? st[st.length - 1] : n;
            
            /* Push the index of current 
            element in the stack */
            st.push(i);
        }
        
        // Return the answer
        return ans;
    }
    
    /* Function to find the indices of 
    previous smaller or equal elements */
    findPSEE(arr) {
        
        // Size of array
        const n = arr.length;
        
        // To store the answer
        const ans = new Array(n).fill(0);
        
        // Stack 
        const st = [];
        
        // Traverse on the array
        for (let i = 0; i < n; i++) {
            
            // Get the current element
            const currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            elements are greater than the current element */
            while (st.length > 0 && arr[st[st.length - 1]] > currEle) {
                st.pop();
            }
            
            // Update the answer
            ans[i] = st.length > 0 ? st[st.length - 1] : -1;
            
            /* Push the index of current 
            element in the stack */
            st.push(i);
        }
        
        // Return the answer
        return ans;
    }
    
    /* Function to find the indices of 
    previous greater or equal elements */
    findPGEE(arr) {
        
        // Size of array
        const n = arr.length;
        
        // To store the answer
        const ans = new Array(n).fill(0);
        
        // Stack 
        const st = [];
        
        // Traverse on the array
        for (let i = 0; i < n; i++) {
            
            // Get the current element
            const currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            elements are smaller than the current element */
            while (st.length > 0 && arr[st[st.length - 1]] < currEle) {
                st.pop();
            }
            
            // Update the answer
            ans[i] = st.length > 0 ? st[st.length - 1] : -1;
            
            /* Push the index of current 
            element in the stack */
            st.push(i);
        }
        
        // Return the answer
        return ans;
    }
    
    /* Function to find the sum of the 
    minimum value in each subarray */
    sumSubarrayMins(arr) {
        
        const nse = this.findNSE(arr);
        
        const psee = this.findPSEE(arr);
        
        // Size of array
        const n = arr.length;
        
        // To store the sum
        let sum = 0;
        
        // Traverse on the array
        for (let i = 0; i < n; i++) {
            
            // Count of first type of subarrays
            const left = i - psee[i];
            
            // Count of second type of subarrays
            const right = nse[i] - i;
            
            /* Count of subarrays where 
            current element is minimum */
            const freq = left * right * 1;
            
            // Contribution due to current element 
            const val = (freq * arr[i] * 1);
            
            // Updating the sum
            sum += val;
        }
        
        // Return the computed sum
        return sum;
    }
    
    /* Function to find the sum of the 
    maximum value in each subarray */
    sumSubarrayMaxs(arr) {
        
        const nge = this.findNGE(arr);
        
        const pgee = this.findPGEE(arr);
        
        // Size of array
        const n = arr.length;
        
        // To store the sum
        let sum = 0;
        
        // Traverse on the array
        for (let i = 0; i < n; i++) {
            
            // Count of first type of subarrays
            const left = i - pgee[i];
            
            // Count of second type of subarrays
            const right = nge[i] - i;
            
            /* Count of subarrays where 
            current element is maximum */
            const freq = left * right * 1;
            
            // Contribution due to current element 
            const val = (freq * arr[i] * 1);
            
            // Updating the sum
            sum += val;
        }
        
        // Return the computed sum
        return sum;
    }
    
    /* Function to find the sum of 
    subarray ranges in each subarray */
    subArrayRanges(arr) {
        
        // Return the result
        return ( this.sumSubarrayMaxs(arr) - 
                 this.sumSubarrayMins(arr) );
    }
}

// Main function to test the solution
const arr = [1, 2, 3];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to find the sum of 
subarray ranges in each subarray */
const ans = sol.subArrayRanges(arr);

console.log("The sum of subarray ranges is:", ans);



// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of given array)

// Calculating the sum of subarray maximums takes O(N) time.
// Calculating the sum of subarray minimums takes O(N) time.
// Space Complexity: O(N)

// Calculating the sum of subarray maximums requires O(N) space.
// Calculating the sum of subarray minimums requires O(N) space.