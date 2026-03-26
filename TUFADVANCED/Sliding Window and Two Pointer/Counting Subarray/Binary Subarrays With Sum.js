// Binary Subarrays With Sum
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a binary array nums and an integer goal. Return the number of non-empty subarrays with a sum goal.



// A subarray is a continuous part of the array.


// Examples:
// Input : nums = [1, 1, 0, 1, 0, 0, 1] , goal = 3

// Output : 4

// Explanation : The subarray with sum 3 are

// [1, 1, 0, 1]

// [1, 1, 0, 1, 0]

// [1, 1, 0, 1, 0, 0]

// [1, 0, 1, 0, 0, 1].

// Input : nums = [0, 0, 0, 0, 1] , goal = 0

// Output : 10

// Explanation : Some of the subarray with sum 0 are

// [0]

// [0, 0]

// [0, 0, 0]

// [0, 0, 0, 0]

// Constraints:
// 1 <= nums.length <= 3*104
// 0 <= goal <= nums.length
// nums consist of only 0 and 1.

// Hint 1
// Think about how to count the number of subarrays with sum ≤ goal and subtract to get those with exact sum. This helps in reducing the problem to a simpler sliding window variation.

// Hint 2
// Sliding window works well for counting subarrays with at most a given sum. Use it twice — once with goal and once with goal - 1 — and subtract the results.


https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/intro-RWmFt8SS


https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/1.png-ykUF8GGE
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/2.png-WBWNuAw2
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/3.png-RFzBQ5WE
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/4.png-mKAAsV55
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/5.png-uRpOlSS6


https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/1.png-qj11-UHn
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/2.png-PoW5V5Zl
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/3.png-c9qMhrUK
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/4.png-fPfKu4PZ
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/5.png-80Vq98l2
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/6.png-dyRzX_C2


https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Binary%20Subarrays%20With%20Sum/result-pkY0Asml

class Solution {
    /* Function to find the number of 
    subarrays with sum equal to `goal` */
    numSubarraysWithSum(nums, goal) {
        
        /* Calculate the number of subarrays with 
        sum exactly equal to `goal` by using the 
        difference between subarrays with sum less
        than or equal to `goal` and those with sum
        less than or equal to `goal-1` */
        return this.numSubarraysWithSumLessEqualToGoal(nums, goal) - this.numSubarraysWithSumLessEqualToGoal(nums, goal - 1);
    }
    
    /* Helper function to find the number of 
    subarrays with sum less than or equal to `goal` */
    numSubarraysWithSumLessEqualToGoal(nums, goal) {
        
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
            sum += nums[r]; 
            
            /* Shrink the window from the left
            side if the sum exceeds `goal` */
            while (sum > goal) {
                sum -= nums[l];  
                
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

let nums = [1, 0, 0, 1, 1, 0];
let goal = 2;

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.numSubarraysWithSum(nums, goal);

// Print the result
console.log(`Number of substrings with sum "${goal}" is: ${ans}`);




// Complexity Analysis: 
// Time Complexity:O(2*2N), where N is the size of the string. The outer loop runs for N time and the inner while loop might be running for N time throughout the program. So it becomes O(2N), also the helper function is being called twice so overall time complexity is O(2*2N).

// Space Complexity: O(1). There is no extra space being used.