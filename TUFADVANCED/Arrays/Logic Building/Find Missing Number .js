// Find missing number
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array of size n containing distinct values in the range from 0 to n (inclusive), return the only number missing from the array within this range.


// Examples:
// Input: nums = [0, 2, 3, 1, 4]

// Output: 5

// Explanation: nums contains 0, 1, 2, 3, 4 thus leaving 5 as the only missing number in the range [0, 5]

// Input: nums = [0, 1, 2, 4, 5, 6]

// Output: 3

// Explanation: nums contains 0, 1, 2, 4, 5, 6 thus leaving 3 as the only missing number in the range [0, 6]

// Input: nums = [1, 3, 6, 4, 2, 5]

// Output:
// 6
// 7
// 0
// 8

// Submit
// Constraints:
// n == nums.length
// 1 <= n <= 104
// 0 <= nums[i] <= n
// All the numbers of nums are unique.

// Hint 1
// "Use the formula for the sum of the first n natural numbers: S= (n×(n+1))/2. Subtract the sum of the array elements from S to find the missing number."

// Hint 2
// Leverage the XOR property: x⊕x=0 and x⊕0=x. XOR all indices and array values; the missing number will be the result.

class Solution {
    // Function to find the missing number 
    missingNumber(nums) {
        // Calculate N from the size of nums
        const N = nums.length; 
        
        // Outer loop that runs from 0 to N
        for (let i = 0; i <= N; i++) {
            /* Flag variable to check 
            if an element exists*/
            let flag = 0;
            
            // Search for the element using linear search
            for (let j = 0; j < N; j++) {
                if (nums[j] === i) {
                    // i is present in the array
                    flag = 1;
                    break;
                }
            }
            
            // Check if the element is missing (flag == 0)
            if (flag === 0) return i;
        }
        
        /*  The following line will never
        execute, it is just to avoid warnings*/
        return -1;
    }
}

const nums = [0, 1, 2, 4];

// Create an instance of the Solution class
const solution = new Solution();

/* Call the missingNumber method 
to find the missing number */
const ans = solution.missingNumber(nums);

console.log("The missing number is: " + ans);

// Approach 
// Iterate let's say i from 0 to N & for each integer i, try to find it in the given array using linear search.
// To find the number, run another loop and consider a flag variable to indicate if the element exists in the array, where flag when set to 1 means the element is present and flag when set to 0 means the element is missing.
// Initially, the flag value will be set to 0. While iterating the array, if we find the element, set the flag to 1 and break out from the loop. Now, for any number i, if its not found the flag will remain 0 even after iterating the whole array and will return the number.
