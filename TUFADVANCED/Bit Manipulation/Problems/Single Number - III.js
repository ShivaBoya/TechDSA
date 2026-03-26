// Single Number - III
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array nums of length n, every integer in the array appears twice except for two integers. Identify and return the two integers that appear only once in the array. Return the two numbers in ascending order.



// For example, if nums = [1, 2, 1, 3, 5, 2], the correct answer is [3, 5], not [5, 3].


// Examples:
// Input : nums = [1, 2, 1, 3, 5, 2]

// Output : [3, 5]

// Explanation : The integers 3 and 5 have appeared only once.

// Input : nums = [-1, 0]

// Output : [-1, 0]

// Explanation : The integers -1 and 0 have appeared only once.

// Input : nums = [1, 9, 1, 2, 8, 2]

// Output:
// [1, 9]
// [8, 9]
// [8, 2]
// [1, 2]

// Submit
// Constraints:
// 2 <= nums.length <= 105
// -3*105 <= nums[i] <= 3*105
// Every integer in nums appears twice except two integers.

// Similar Problems

// Hint 1
// The XOR result, x⊕y, will have at least one bit set to 1. This bit represents a position where x and y differ. Isolate this bit by using diff=xor_result&−xor_result, which gives the rightmost set bit.

// Hint 2
// Partition the array into two groups based on whether the numbers have the differentiating bit set (1) or unset (0). One group will contain x, and the other will contain y. XOR the elements in each group to isolate x and y.



//Brute
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20III/1.png-4hKwTZTZ
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20III/2.png-xIiXcLhJ
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20III/3.png-nnyETGjh
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20III/4.png-eVk5GxTN
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20III/5.png-E02kwyA4


class Solution {
    /* Function to get the single 
    number in the given array */
    singleNumber(nums) {
        
        // Array to store the answer
        let ans = [];
        
        /* Map to store the elements 
        and their frequencies */
        let mpp = new Map();
        
        // Iterate on the array
        for (let num of nums) {
            mpp.set(num, (mpp.get(num) || 0) + 1); // Update the map
        }
        
        // Iterate on the map
        for (let [key, value] of mpp.entries()) {
            // If frequency is 1
            if (value === 1) {
                /* Add the element to
                the result array */
                ans.push(key);
            }
        }
        
        // Return the result after sorting
        ans.sort((a, b) => a - b);
        return ans;
    }
}

// Creating an instance of Solution class
let sol = new Solution();

// Function call to get the single number in the given array
let nums = [1, 2, 1, 3, 5, 2];
let ans = sol.singleNumber(nums);

console.log("The single numbers in given array are: " + ans[0] + " and " + ans[1]);
