// Count of odd numbers in array
// 100
// Easy
// Companies
// Given an array of n elements. The task is to return the count of the number of odd numbers in the array.


// Examples:
// Input: n=5, array = [1,2,3,4,5]



// Output: 3



// Explanation: The three odd elements are (1,3,5).

// Input: n=6, array = [1,2,1,1,5,1]



// Output: 5



// Explanation: The five odd elements are one 5 and four 1's.
class Solution {
    // Function to count the odd numbers in an array 
    countOdd(arr, n) {
        let count = 0;
        // Iterate through the array
        for (let i = 0; i < n; i++) {
       // Check for odd values and increment
            if (arr[i] % 2 !== 0) {
                count++;
            }
        }
        return count;
    }
}

// Creating an instance of Solution class
const sol = new Solution();
const arr = [1, 2, 3, 4, 5];
const n = arr.length;

// Function to count the odd numbers in an array
const count = sol.countOdd(arr, n);
console.log("Count of odd numbers:", count);