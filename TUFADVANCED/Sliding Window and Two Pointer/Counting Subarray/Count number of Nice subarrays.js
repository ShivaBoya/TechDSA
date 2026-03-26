// Count number of Nice subarrays
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array nums and an integer k. An array is called nice if and only if it contains k odd numbers. Find the number of nice subarrays in the given array nums.



// A subarray is continuous part of the array.


// Examples:
// Input : nums = [1, 1, 2, 1, 1] , k = 3

// Output : 2

// Explanation : The subarrays with three odd numbers are

// [1, 1, 2, 1]

// [1, 2, 1, 1]

// Input : nums = [4, 8, 2] , k = 1

// Output : 0

// Explanation : The array does not contain any odd number.

// Input : nums = [41, 3, 5] , k = 2

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= nums.length <= 5*104
// 1 <= nums[i] <= 105
// 1 <= k <= nums.length

// Hint 1
// Identify the positions of odd numbers in the array. Each "nice" subarray must contain exactly k odd numbers. Use a prefix sum or sliding window approach to count subarrays with exactly k odd numbers.

// Hint 2
// Maintain two pointers (left and right) to define the current subarray. Expand the window by moving the right pointer until the subarray contains k odd numbers. Once the subarray contains k odd numbers, count all valid subarrays starting from the left pointer.

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/1.png-WAo1dQVp
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/2.png-iaZrO1j1

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/1.png-V-ehdd7H
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/2.png--TvrwYqx
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/3.png-HIT7DmTV
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/4.png-xwl7sUMa
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/5.png-eefbIgEV

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/1.png-Eg9C2Kk8
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/2.png-x4-OlQfE
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/3.png-khSWIYKb
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/4.png-EO3MQbyx
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/5.png-iumtYLdv
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/6.png-3EEwUCCd

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Count%20number%20of%20Nice%20subarrays/result-lBThOU01
class Solution {
    /* Function to find the number of 
    nice subarrays with k odd numbers */
    numberOfOddSubarrays(nums, k) {
        
        /* Calculate the number of subarrays with 
        sum exactly equal to `k` by using the 
        difference between subarrays with sum less
        than or equal to `k` and those with sum
        less than or equal to `k-1` */
        return this.helper(nums, k) - this.helper(nums, k - 1);
    }
    
    /* Helper function to find the number of 
    subarrays with sum less than or equal to `goal` */
    helper(nums, goal) {
        
        /* If goal is negative, there 
        can't be any valid subarray sum */
        if (goal < 0) return 0;
        
        // Pointers to maintain the current window
        let l = 0, r = 0; 
        
        /* Variable to track the current 
        sum of elements in the window*/
        let sum = 0;      
        
        // Variable to count the number of subarrays
        let count = 0;   
        
        // Iterate through the array 
        while (r < nums.length) {
            sum += nums[r] % 2; 
            
            /* Shrink the window from the left
            side if the sum exceeds `goal` */
            while (sum > goal) {
                sum -= nums[l] % 2;  
                
                // Move the left pointer `l` forward
                l++;            
            }
            
            /* Count all subarrays ending at
            `r` that satisfy the sum condition */
            count += (r - l + 1);
            
            // Move the right pointer `r` forward 
            r++; 
        }
        
        // Return the total count of subarrays
        return count;
    }
}

let nums = [1, 1, 2, 1, 1];
let k = 1;

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.numberOfOddSubarrays(nums, k);

// Print the result
console.log(`Number of nice subarrys with "${k}" odd elements is: ${ans}`);



// Complexity Analysis: 
// Time Complexity:O(2*2N), where N is the size of the string. The outer loop runs for N time and the inner while loop might be running for N time throughout the program. So it becomes O(2N), also the helper function is being called twice so overall time complexity is O(2*2N).

// Space Complexity: O(1). There is no extra space being used.