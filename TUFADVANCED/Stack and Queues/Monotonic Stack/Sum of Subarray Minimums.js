// Sum of Subarray Minimums
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of integers arr of size n, calculate the sum of the minimum value in each (contiguous) subarray of arr. Since the result may be large, return the answer modulo 109 +7.


// Examples:
// Input: arr = [3, 1, 2, 5]

// Output: 18

// Explanation: The minimum of subarrays: [3], [1], [2], [5], [3, 1], [1, 2], [2, 5], [3, 1, 2], [1, 2, 5], [3, 1, 2, 5] are 3, 1, 2, 5, 1, 1, 2, 1, 1, 1 respectively and their sum is 18.

// Input: arr = [2, 3, 1]

// Output: 10

// Explanation: The minimum of subarrays: [2], [3], [1], [2,3], [3,1], [2,3,1] are 2, 3, 1, 2, 1, 1 respectively and their sum is 10.

// Input: arr = [11, 81, 94, 43, 3]

// Output:
// 444
// 434
// 450
// 442

// Submit
// Constraints:
//   1 <= arr.length <= 105
//   1 <= arr[i] <= 106

// Similar Problems

// Hint 1
// Instead of generating all subarrays, count how many times each element is the minimum in different subarrays. Use a monotonic increasing stack to determine for each element.

// Hint 2
// Traverse left to right using a monotonic increasing stack to compute L[i]. Traverse right to left using a monotonic increasing stack to compute R[i].






//Brute

https://static.takeuforward.org/premium/Stack%20/%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/Image_1-6dsQyqGp


class Solution {

   /* Function to find the sum of the 
   minimum value in each subarray */
   sumSubarrayMins(arr) {
       
       // Size of array
       let n = arr.length;
       
       let mod = 1e9 + 7; // Mod value
       
       // To store the sum
       let sum = 0;
       
       // Traverse on the array
       for (let i = 0; i < n; i++) {
           
           // To store the minimum of subarray
           let mini = arr[i];
           
           /* Nested loop to get all 
           subarrays starting from index i */
           for (let j = i; j < n; j++) {
               
               // Update the minimum value
               mini = Math.min(mini, arr[j]);
               
               // Update the sum
               sum = (sum + mini) % mod;
           }
       }
       
       // Return the computed sum
       return sum;
   }
}

// Main function to test the solution
const arr = [3, 1, 2, 5];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to find the sum of the 
minimum value in each subarray */
const ans = sol.sumSubarrayMins(arr);

console.log("The sum of minimum value in each subarray is:", ans);





// Complexity Analysis:
// Time Complexity: O(N2)
// Using two nested loops.

// Space Complexity: O(1)
// Using only a couple of variables.




//Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/1.png-otLkp-0o
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/2.png-hMaMJopY
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/3.png--abdiQi-
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/4.png-wqlYZgRs
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/5.png-ThD2k07t
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Sum%20of%20Subarray%20Minimums/6.png-A8WGK6Uk


class Solution {
    /* Function to find the indices 
    of next smaller elements */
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
            
            // Pop the elements in the stack until 
            // the stack is not empty and the top 
            // element is not the smaller element
            while (st.length > 0 && arr[st[st.length - 1]] >= arr[i]) {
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
            
            // Pop the elements in the stack until 
            // the stack is not empty and the top 
            // elements are greater than the current element
            while (st.length > 0 && arr[st[st.length - 1]] > arr[i]) {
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

    /* Function to find the sum of 
    the minimum value in each subarray */
    sumSubarrayMins(arr) {
        
        const nse = this.findNSE(arr);
        const psee = this.findPSEE(arr);
        
        // Size of array
        const n = arr.length;
        
        const mod = 1e9 + 7; // Mod value
        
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
            const val = (freq * arr[i]) % mod;
            
            // Updating the sum
            sum = (sum + val) % mod;
        }
        
        // Return the computed sum
        return sum;
    }
}

// Main function to test the solution
const arr = [3, 1, 2, 5];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to find the sum of the 
minimum value in each subarray */
const ans = sol.sumSubarrayMins(arr);

console.log("The sum of minimum value in each subarray is:", ans);



// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of given array)

// Finding the indices of next smaller elements and previous smaller elements take O(2*N) time each.
// Calculating the sum of subarrays minimum takes O(N) time.
// Space Complexity: O(N)

// Finding the indices of the next smaller elements and previous smaller elements takes O(N) space each due to stack space.
// Storing the indices of the next smaller elements and previous smaller elements takes O(N) space each.
