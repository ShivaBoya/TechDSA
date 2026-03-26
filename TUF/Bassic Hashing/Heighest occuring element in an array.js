// Highest Occurring Element in an Array
// 100
// Easy
// Companies
// Given an array of n integers, find the most frequent element in it i.e., the element that occurs the maximum number of times. If there are multiple elements that appear a maximum number of times, find the smallest of them.



// Please note that this section might seem a bit difficult without prior knowledge on what hashing is, we will soon try to add basics concepts for your ease! If you know the concepts already please go ahead to give a shot to the problem. Cheers!


// Examples:
// Input: arr = [1, 2, 2, 3, 3, 3]

// Output: 3

// Explanation: The number 3 appears the most (3 times). It is the most frequent element.

// Input: arr = [4, 4, 5, 5, 6]

// Output: 4

// Explanation: Both 4 and 5 appear twice, but 4 is smaller. So, 4 is the most frequent element.
class Solution {
    /* Function to get the highest 
    occurring element in array nums */
    mostFrequentElement(nums) {
        
        // Variable to store the size of array
        let n = nums.length;
        
        // Variable to store maximum frequency
        let maxFreq = 0; 
        
        /* Variable to store element 
        with maximum frequency */
        let maxEle = 0;
        
        // Visited array
        let visited = new Array(n).fill(false);
        
        // First loop
        for (let i = 0; i < n; i++) {
            // Skip second loop if already visited
            if (visited[i]) continue;
            
            /* Variable to store frequency
            of current element */
            let freq = 0;
            
            // Second loop
            for (let j = i; j < n; j++) {
                if (nums[i] == nums[j]) {
                    freq++;
                    visited[j] = true;
                }
            }
            
            /* Update variables if new element having 
            highest frequency is found */
            if (freq > maxFreq) {
                maxFreq = freq;
                maxEle = nums[i];
            } else if (freq == maxFreq) {
                maxEle = Math.min(maxEle, nums[i]);
            }
        }
        
        // Return the result
        return maxEle;
    }
}

// Input array
let nums = [4, 4, 5, 5, 6];

// Creating an instance of Solution class
let sol = new Solution();

/* Function call to get the
highest occurring element in array nums */
let ans = sol.mostFrequentElement(nums);

console.log("The highest occurring element in the array is: " + ans);
