// Sum of Highest and Lowest Frequency
// 100
// Easy
// Companies
// Given an array of n integers, find the sum of the frequencies of the highest occurring number and lowest occurring number.


// Examples:
// Input: arr = [1, 2, 2, 3, 3, 3]

// Output: 4

// Explanation: The highest frequency is 3 (element 3), and the lowest frequency is 1 (element 1). Their sum is 3 + 1 = 4.

// Input: arr = [4, 4, 5, 5, 6]

// Output: 3

// Explanation: The highest frequency is 2 (elements 4 and 5), and the lowest frequency is 1 (element 6). Their sum is 2 + 1 = 3.
class Solution {
    /* Function to get the sum of highest
    and lowest frequency in array */
    sumHighestAndLowestFrequency(nums) {
        
        // Variable to store the size of array
        let n = nums.length;
        
        /* Variable to store maximum 
        and minimum frequency */
        let maxFreq = 0;
        let minFreq = n;

        // Visited array
        let visited = Array(n).fill(false);
        
        // First loop
        for (let i = 0; i < n; i++) {
            // Skip second loop if already visited
            if (visited[i]) continue;
            
            /* Variable to store frequency
            of current element */
            let freq = 0;
            
            // Second loop
            for (let j = i; j < n; j++) {
                if (nums[i] === nums[j]) {
                    freq++;
                    visited[j] = true;
                }
            }
            
            /* Update maximum and 
            minimum frequencies */
            maxFreq = Math.max(maxFreq, freq);
            minFreq = Math.min(minFreq, freq);
            
        }
        
        // Return the required sum
        return maxFreq + minFreq;
    }
}

// Example usage
let nums = [1, 2, 2, 3, 3, 3];

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to get the sum of highest
and lowest frequency in array */
let ans = sol.sumHighestAndLowestFrequency(nums);

console.log("The sum of highest and lowest frequency in the array is:", ans);