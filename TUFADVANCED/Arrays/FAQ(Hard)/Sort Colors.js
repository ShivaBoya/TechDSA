// Sort an array of 0's 1's and 2's
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array nums consisting of only 0, 1, or 2. Sort the array in non-decreasing order. The sorting must be done in-place, without making a copy of the original array.


// Examples:
// Input: nums = [1, 0, 2, 1, 0]

// Output: [0, 0, 1, 1, 2]

// Explanation: The nums array in sorted order has 2 zeroes, 2 ones and 1 two

// Input: nums = [0, 0, 1, 1, 1]

// Output: [0, 0, 1, 1, 1]

// Explanation: The nums array in sorted order has 2 zeroes, 3 ones and zero twos

// Input: nums = [1, 1, 2, 2, 1]

// Output:
// [1, 1, 1, 2, 2]
// [1, 1, 2, 2, 2]
// [2, 2, 1, 1, 1]
// [1, 1, 2, 2, 1]

// Submit
// Constraints:
// 1 <= nums.length <= 105
// nums consists of 0, 1 and 2 only.

// Similar Problems

// Sort List


// Wiggle Sort

// TUF Logo

// Hint 1
// "Use three pointers (low, mid, and high) to partition the array into three regions: Elements less than 1 (0) are moved to the left (region of 0s). Elements equal to 1 are in the middle. Elements greater than 1 (2) are moved to the right (region of 2s)."

// Hint 2
// "If the element at mid is 0, swap it with the element at low and move both pointers forward. If the element at mid is 1, move the mid pointer forward. If the element at mid is 2, swap it with the element at high and move high backward."

//Brute Force
class Solution {
    // Function to sort the array
    sortZeroOneTwo(nums) {
        // Sort the array using Array.prototype.sort()
        nums.sort((a, b) => a - b);
    }
}

// Main function
let nums = [2, 0, 1, 1, 0, 2];

// Create an instance of Solution class
let sol = new Solution();

sol.sortZeroOneTwo(nums);

// Print the array elements
console.log(nums.join(" "));


//Better

class Solution {
    // Function to sort the array containing only 0s, 1s, and 2s
    sortZeroOneTwo(nums) {
        let cnt0 = 0;
        let cnt1 = 0;
        let cnt2 = 0;

        // Counting the number of 0s, 1s, and 2s in the array
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                cnt0++;
            } else if (nums[i] === 1) {
                cnt1++;
            } else {
                cnt2++;
            }
        }

        /* Placing the elements in the
           original array based on counts */
        // placing 0's
        for (let i = 0; i < cnt0; i++) {
            nums[i] = 0;
        }

        // placing 1's
        for (let i = cnt0; i < cnt0 + cnt1; i++) {
            nums[i] = 1;
        }

        // placing 2's
        for (let i = cnt0 + cnt1; i < nums.length; i++) {
            nums[i] = 2;
        }
    }
}

// Main function
let nums = [0, 2, 1, 2, 0, 1];

// Create an instance of Solution class
let sol = new Solution();

sol.sortZeroOneTwo(nums);

// Print the array elements after sorting
console.log("After sorting:");
console.log(nums.join(" "));

//Optimal
https://static.takeuforward.org/premium/Arrays/FAQs%20Medium/Sort%20an%20array%20of%200's%201's%20and%202's/illustration-PmnBAeYo
https://static.takeuforward.org/premium/Arrays/FAQs%20Medium/Sort%20an%20array%20of%200's%201's%20and%202's/1a.svg-zkSeoV1c
https://static.takeuforward.org/premium/Arrays/FAQs%20Medium/Sort%20an%20array%20of%200's%201's%20and%202's/3.svg-3xI3zM5r
https://static.takeuforward.org/premium/Arrays/FAQs%20Medium/Sort%20an%20array%20of%200's%201's%20and%202's/4.svg-WDyeHoji
https://static.takeuforward.org/premium/Arrays/FAQs%20Medium/Sort%20an%20array%20of%200's%201's%20and%202's/5.svg-tw4sl1tu
class Solution {
    // Function to sort the array containing only 0s, 1s, and 2s
    sortZeroOneTwo(nums) {
        // 3 pointers: low, mid, high
        let low = 0, mid = 0, high = nums.length - 1;
        
        while (mid <= high) {
            if (nums[mid] === 0) {
                
                /* Swap nums[low] and nums[mid], then
                move both low and mid pointers forward*/
                [nums[low], nums[mid]] = [nums[mid], nums[low]];
                low++;
                mid++;
                
            } else if (nums[mid] === 1) {
                
                // Move mid pointer forward
                mid++;
                
            } else {
                
                /* Swap nums[mid] and nums[high], 
                then move high pointer backward*/
                [nums[mid], nums[high]] = [nums[high], nums[mid]];
                high--;
                
            }
        }
    }
}

// Main function
let nums = [0, 2, 1, 2, 0, 1];

// Create an instance of Solution class
let sol = new Solution();

sol.sortZeroOneTwo(nums);

// Print the array elements after sorting
console.log("After sorting:");
console.log(nums.join(" "));
