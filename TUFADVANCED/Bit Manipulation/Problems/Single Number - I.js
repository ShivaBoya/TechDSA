// Single Number - I
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of nums of n integers. Every integer in the array appears twice except one integer. Find the number that appeared once in the array.


// Examples:
// Input : nums = [1, 2, 2, 4, 3, 1, 4]

// Output : 3

// Explanation : The integer 3 has appeared only once.

// Input : nums = [5]

// Output : 5

// Explanation : The integer 5 has appeared only once.

// Input : nums = [1, 3, 10, 3, 5, 1, 5]

// Output:
// 1
// 3
// 5
// 10

// Submit
// Constraints:
// 1 <= n <= 105
// -3*105 <= nums[i] <= 3*105

// Similar Problems

// Hint 1
// When you XOR all the numbers in the array, the duplicate numbers cancel out, leaving only the unique number.

// Hint 2
// Traverse the array and XOR all the elements together. At the end of the traversal, the result will be the number that appears only once because the XOR of duplicates will be zero.

//Brute
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/1.png-BdP-KN4O
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/2.png-hUI2u4QG
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/3.png-CWkFHmiK
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/4.png-p9EaNald
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/5.png-0uFQov0Q

class Solution {
    /* Function to get the single 
    number in the given array */
    singleNumber(nums) {
        
        /* Map to store the elements 
        and their frequencies */
        let mpp = new Map();
        
        // Iterate on the array
        nums.forEach(num => {
            mpp.set(num, (mpp.get(num) || 0) + 1); //Update the map
        });
        
        // Iterate on the map
        for (let [key, value] of mpp) {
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

// Example usage
let nums = [1, 2, 2, 4, 3, 1, 4];

/* Creating an instance of 
Solution class */
let sol = new Solution(); 

/* Function call to get the single 
number in the given array */
let ans = sol.singleNumber(nums);

console.log("The single number in given array is:", ans);



//Optimal
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/1.png-SokHAhfN
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/2.png-0wW8bZyF
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Single%20Number%20-%20I/3.png-SB1tQftX


class Solution {
    /* Function to get the single 
    number in the given array */
    singleNumber(nums) {
        /* Variable to store XOR
        of all numbers in array */
        let XOR = 0;
        
        /* Iterate on the array to
        find XOR of all elements */
        for (let i = 0; i < nums.length; i++) {
            XOR ^= nums[i];    
        }
        
        // XOR stores the required answer
        return XOR;        
    }
}

const nums = [1, 2, 2, 4, 3, 1, 4];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to get the single 
number in the given array */
const ans = sol.singleNumber(nums);

console.log("The single number in given array is: " + ans);
