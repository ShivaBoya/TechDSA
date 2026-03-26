// Single element in sorted array
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array nums sorted in non-decreasing order. Every number in the array except one appears twice. Find the single number in the array.


// Examples:
// Input :nums = [1, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6]

// Output:4

// Explanation: Only the number 4 appears once in the array.

// Input : nums = [1, 1, 3, 5, 5]

// Output:3

// Explanation: Only the number 3 appears once in the array.

// Input :nums = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7]

// Output:
// 1
// 7
// 6
// 5

// Submit
// Constraints:
//   n == nums.length
//   1 <= n <= 104
//   -104 <= nums[i] <= 104

// Hint 1
// The array is sorted, which means duplicate numbers will appear consecutively. The single number will break this pattern of consecutive duplicates. Use this property to identify the single number efficiently.

// Hint 2
// "Perform a binary search to locate the single number. At each step, check the pairing pattern: If nums[mid] == nums[mid + 1], the single number lies in the unsorted half beyond this pair. Otherwise, if nums[mid] == nums[mid - 1], the single number lies before this pair."

//Brute 1

class Solution {
    /* Function to find the single non
       duplicate element in a sorted array */
    singleNonDuplicate(nums) {
        let n = nums.length; // Size of the array.
        
        /* If array has only one element
           return it immediately.*/
        if (n === 1) return nums[0];

        /* Traverse through the array to find 
           the single non-duplicate element.*/
        for (let i = 0; i < n; i++) {
            // Check for the first index.
            if (i === 0) {
                if (nums[i] !== nums[i + 1])
                    return nums[i];
            }
            // Check for the last index.
            else if (i === n - 1) {
                if (nums[i] !== nums[i - 1])
                    return nums[i];
            }
            // Check for any other index.
            else {
                if (nums[i] !== nums[i - 1] && nums[i] !== nums[i + 1])
                    return nums[i];
            }
        }

        /* Dummy return statement,
           should never reach here.*/
        return -1;
    }
}

let nums = [1, 1, 2, 2, 3, 3, 4];  

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.singleNonDuplicate(nums);

// Print the result
console.log("The single element is:", ans);



//Brute 11
class Solution {
    /* Function to find the single non
       duplicate element in a sorted array */
    singleNonDuplicate(nums) {
        let n = nums.length; // Size of the array.
        
        /* XOR all the elements to find 
           the single non-duplicate element. */
        let ans = 0;
        for (let num of nums) {
            ans ^= num;
        }
        
        /* Return the single non 
           duplicate element found. */
        return ans;
    }
}

let nums = [1, 1, 2, 2, 3, 3, 4];

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.singleNonDuplicate(nums);

// Print the result
console.log("The single element is:", ans);



//Optimal
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Single%20element%20in%20sorted%20array/1.png-Kq2ZDqui
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Single%20element%20in%20sorted%20array/2.png-YZM6xocq
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Single%20element%20in%20sorted%20array/3.png-FpK1M4Gd
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Single%20element%20in%20sorted%20array/4.png-_tuK2EIm


class Solution {
    /* Function to find the single non 
       duplicate element in a sorted array */
    singleNonDuplicate(nums) {
        let n = nums.length; // Size of the array.

        // Edge cases:
        if (n === 1) return nums[0];
        if (nums[0] !== nums[1]) return nums[0];
        if (nums[n - 1] !== nums[n - 2]) return nums[n - 1];

        let low = 1, high = n - 2;
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            // If nums[mid] is the single element:
            if (nums[mid] !== nums[mid + 1] && nums[mid] !== nums[mid - 1]) {
                return nums[mid];
            }

            // We are in the left part:
            if ((mid % 2 === 1 && nums[mid] === nums[mid - 1])
                || (mid % 2 === 0 && nums[mid] === nums[mid + 1])) {
                // Eliminate the left half:
                low = mid + 1;
            }
            // We are in the right part:
            else {
                // Eliminate the right half:
                high = mid - 1;
            }
        }

        // Dummy return statement:
        return -1;
    }
}

let nums = [1, 1, 2, 2, 3, 3, 4];

// Create an object of the Solution class.
let sol = new Solution();

let ans = sol.singleNonDuplicate(nums);

// Print the result.
console.log(`The single element is: ${ans}`);
