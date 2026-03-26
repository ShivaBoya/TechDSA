// Maximum Consecutive Ones
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a binary array nums, return the maximum number of consecutive 1s in the array.



// A binary array is an array that contains only 0s and 1s.


// Examples:
// Input: nums = [1, 1, 0, 0, 1, 1, 1, 0]

// Output: 3

// Explanation: The maximum consecutive 1s are present from index 4 to index 6, amounting to 3 1s

// Input: nums = [0, 0, 0, 0, 0, 0, 0, 0]

// Output: 0

// Explanation: No 1s are present in nums, thus we return 0

// Input: nums = [1, 0, 1, 1, 1, 0, 1, 1, 1]

// Output:
// 1
// 3
// 4
// 7

// Submit
// Constraints:
// 1 <= nums.length <= 105
// nums[i] is either 0 or 1.

// Similar Problems
https://static.takeuforward.org/premium/Arrays/Fundamentals/Maximum%20Consecutive%20Ones/1.svg-zCZuwOBN
https://static.takeuforward.org/premium/Arrays/Fundamentals/Maximum%20Consecutive%20Ones/2.svg-CLd7CyUq
https://static.takeuforward.org/premium/Arrays/Fundamentals/Maximum%20Consecutive%20Ones/3.svg-aVcz7Iw7
https://static.takeuforward.org/premium/Arrays/Fundamentals/Maximum%20Consecutive%20Ones/4.svg-nW8kdA7J
https://static.takeuforward.org/premium/Arrays/Fundamentals/Maximum%20Consecutive%20Ones/5.svg-7cpMa1vb
https://static.takeuforward.org/premium/Arrays/Fundamentals/Maximum%20Consecutive%20Ones/6.svg-YFzhPkKo


// Hint 1
// Traverse the array while keeping a running count of consecutive 1s. Reset the count to 0 whenever a 0 is encountered.

// Hint 2
// Maintain a variable to track the maximum count of consecutive 1s observed during traversal.

class Solution {
    findMaxConsecutiveOnes(nums) {
        /* Initialize count and max_count 
              to track current and maximum consecutive 1s */
        let cnt = 0;
        let maxi = 0;

        // Traverse the array
        for (let i = 0; i < nums.length; i++) {

            /*If the current element is 
           1, increment the count*/
            if (nums[i] == 1) {
                cnt++;

                /*Update maxi if current 
               count is greater than maxi*/
                maxi = Math.max(maxi, cnt);

            } else {
                // If the current element is 0, reset the count
                cnt = 0;
            }
        }

        // Return the maximum count of consecutive 1s
        return maxi;
    }
}

const nums = [1, 1, 0, 1, 1, 1];

// Create an instance of the Solution class
const sol = new Solution();

// Find and print the maximum consecutive 1s
const ans = sol.findMaxConsecutiveOnes(nums);
console.log("The maximum consecutive 1's are " + ans);