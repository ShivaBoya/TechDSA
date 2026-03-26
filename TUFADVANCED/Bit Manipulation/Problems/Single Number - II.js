// Single Number - II
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array nums where each integer in nums appears thrice except one. Find out the number that has appeared only once.


// Examples:
// Input : nums = [2, 2, 2, 3]

// Output : 3

// Explanation : The integers 3 has appeared only once.

// Input : nums = [1, 0, 3, 0, 1, 1, 3, 3, 10, 0]

// Output : 10

// Explanation : The integers 10 has appeared only once.

// Input : nums = [5, 0, 1, 10, 1, 1, 5, 5, 10, 10]

// Output:
// 5
// 1
// 0
// 10

// Submit
// Constraints:
// 1 <= n <= 3*104
// -231 <= nums[i] <= 231 - 1

// Similar Problems

// Hint 1
// For each bit position (0 to 31), traverse the array and count how many numbers have that bit set to 1. Use the modulo operation (count % 3) to identify whether the unique number has that bit set.

// Hint 2
// After computing the bit values for all positions, combine them to form the unique number. Ensure you handle negative numbers correctly by checking the most significant bit




//Brute



class Solution {
    /* Function to get the single 
    number in the given array */
    singleNumber(nums) {
        
        /* Map to store the elements 
        and their frequencies */
        let mpp = new Map();
        
        // Iterate on the array
        for (let i = 0; i < nums.length; i++) {
            mpp.set(nums[i], (mpp.get(nums[i]) || 0) + 1); // Update the map
        }
        
        // Iterate on the map
        for (let [key, value] of mpp.entries()) {
            // If frequency is 1
            if (value === 1) {
                // Return the element
                return key;
            }
        }
        
        /* Return -1, if there is no 
        number having frequency 1 */
        return -1;
    }
}

// Test the function
let nums = [2, 2, 2, 3];

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to get the single 
number in the given array */
let ans = sol.singleNumber(nums);

console.log("The single number in given array is: " + ans);


// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of the array) –

// Traversing the array to update the Hash Map - O(N).
// Traversing on the map - O(N) (in worst case).
// Space Complexity: O(N) – Using a hashmap data structure and in the worst-case (when all elements in the array are unique), it will store N key-value pairs.


//Better1



class Solution {
    /* Function to get the single 
    number in the given array */
    singleNumber(nums) {
        // Variable to store the ans
        let ans = 0;
        
        // Checking every bit position
        for (let bitIndex = 0; bitIndex < 32; bitIndex++) {
            
            /* Variable to count number of 
            set bits in bitIndex position */
            let count = 0;
            
            // Traversing all elements 
            for (let i = 0; i < nums.length; i++) {
                
                /* Counting elements having set
                bits at bitIndex position */
                if (nums[i] & (1 << bitIndex)) {
                    count++;
                }
            }
            
            // Updating bits in answer
            if (count % 3 != 0) {
                ans |= (1 << bitIndex);
            }
        }
        
        return ans;
    }
}

const nums = [2, 2, 2, 3];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to get the single 
number in the given array */
const ans = sol.singleNumber(nums);

console.log("The single number in given array is:", ans);


// Complexity Analysis:
// Time Complexity: O(32*N) – For every 32-bit position, all the elements of the array are traversed.

// Space Complexity: O(1) – Using a couple of variables i.e., constant space.


//Better

https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20II/illustration-oYPaGBwy


class Solution {
    /* Function to get the single 
    number in the given array */
    singleNumber(nums) {
        // Variable to store size of array
        let n = nums.length;
        
        // Sorting the array
        nums.sort((a, b) => a - b);
        
        // Traversing the array
        for (let i = 1; i < nums.length; i += 3) {
            /* Checking the elements 
            in the bucket */
            if (nums[i] != nums[i - 1]) {
                // Return the single number
                return nums[i - 1];
            }
        }
        
        /* If not found till now, then 
        the last number will be single */
        return nums[n - 1];
    }
}

// Example usage
let nums = [2, 2, 2, 3];

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to get the single 
number in the given array */
let ans = sol.singleNumber(nums);

console.log("The single number in given array is:", ans);


// Complexity Analysis:
// Time Complexity: O(Nlog(N)) –

// Sorting the array takes O(Nlog(N)) TC.
// Traversing the array takes O(N) TC. Hence, O(Nlog(N)) + O(N) = O(Nlog(N)).
// Space Complexity: O(1) Using a couple of variables i.e., constant space.



//Optimal



class Solution {
    singleNumber(nums) {
        // Two buckets
        let ones = 0, twos = 0;

        // Traverse the array 
        for (let i = 0; i < nums.length; i++) {
            // Add the number to Ones, if it is not in Twos
            ones = (ones ^ nums[i]) & ~twos;

            // Add the number to Twos, if it is already in Ones
            twos = (twos ^ nums[i]) & ~ones;
        }

        return ones;
    }
}

// Main function
const nums = [1, 0, 3, 0, 1, 1, 3, 3, 10, 0];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to find the number that appears only once
const ans = sol.singleNumber(nums);

console.log("The single number(II) is:", ans);

// Complexity Analysis:
// Time Complexity: O(N), where N is the number of elements in the array
// Traversing the array once takes linear time.

// Space Complexity: O(1), as only a couple of variables are used.