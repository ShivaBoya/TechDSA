// Remove K Digits
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a string nums representing a non-negative integer, and an integer k, find the smallest possible integer after removing k digits from num.


// Examples:
// Input: nums = "541892", k = 2

// Output: "1892"

// Explanation: Removing the two digits 5 and 4 yields the smallest number, 1892.

// Input: nums = "1002991", k = 3

// Output: "21"

// Explanation: Remove the three digits 1(leading one), 9, and 9 to form the new number 21(Note that the output must not contain leading zeroes) which is the smallest.

// Input: nums = "10", k = 2

// Output:
// "0"
// "1"
// ""
// "10"

// Submit
// Constraints:
//   1 <= k <= nums.length <= 104
//   nums consists of only digits.
//   nums does not have any leading zeros except for the zero itself.

// Hint 1
// Use a monotonic increasing stack to maintain the digits that will form the final number.

// Hint 2
// While iterating through nums. If the current digit is smaller than the top of the stack, remove the top of the stack (if k > 0). Push the current digit onto the stack.


https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Remove%20K%20Digits/1.png-hpsoAzYT
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Remove%20K%20Digits/2.png-yAdeGflC
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Remove%20K%20Digits/3.png-tOWUCC9u
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Remove%20K%20Digits/4.png-U32JFIrp

class Solution {
    /* Function to find the smallest possible 
    integer after removing k digits */
    removeKdigits(nums, k) {
        
        let st = []; // Stack
        
        // Traverse on the given string
        for(let i = 0; i < nums.length; i++) {
            
            // Current digit
            let digit = nums[i];
            
            /* Pop last digits (when possible)
            if a smaller digit is found*/
            while(st.length > 0 && k > 0
                  && st[st.length - 1] > digit) {

                st.pop(); // Pop the last digit
                k--; // Decrement K by 1
            }
            
            // Push the current digit
            st.push(digit);
        }
        
        // If more digits can be removed
        while(st.length > 0 && k > 0) {
            
            st.pop(); // Pop the last added digits
            k--; // Decrement K by 1
        }
        
        // Handling edge case
        if(st.length === 0) return "0";
        
        // To store the result
        let res = "";
        
        // Adding digits in stack to result
        while(st.length > 0) {
            res += st.pop();
        }
        
        // Trimming the zeroes at the back
        res = res.replace(/0+$/, '');
        
        // Reverse to get the actual number
        res = res.split('').reverse().join('');
        
        // Edge case
        if(res.length === 0) return "0";
        
        // Return the stored result
        return res;
    }
}

let nums = "541892";
let k = 2;

/* Creating an instance of 
Solution class */
let sol = new Solution(); 

/* Function call to find the smallest 
possible integer after removing k digits */
let ans = sol.removeKdigits(nums, k);

console.log("The smallest possible integer after removing k digits is: " + ans);




// Complexity Analysis:
// Time Complexity: O(N) (where N is the length of the given number)

// Traversing the given string takes O(N) time.
// Each element is pushed onto and popped from the stack at most once in worst-case taking o(N) time.
// Removing the remaining digits (if k > 0) takes O(k) time which can go upto O(N) in worst-case.
// Forming the result, trimming the zeros and reversing the digits takes O(N) time.
// Space Complexity: O(N)

// The stack space can be O(N) in the worst-case.