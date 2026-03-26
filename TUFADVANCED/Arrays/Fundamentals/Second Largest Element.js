// Second Largest Element
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums, return the second-largest element in the array. If the second-largest element does not exist, return -1.


// Examples:
// Input: nums = [8, 8, 7, 6, 5]

// Output: 7

// Explanation: The largest value in nums is 8, the second largest is 7

// Input: nums = [10, 10, 10, 10, 10]

// Output: -1

// Explanation: The only value in nums is 10, so there is no second largest value, thus -1 is returned

// Input: nums = [7, 7, 2, 2, 10, 10, 10]

// Output:
// 10
// 2
// 7
// 0

// Submit
// Constraints:
// 1 <= nums.length <= 105
// -104 <= nums[i] <= 104
// nums may contain duplicate elements.

// Hint 1
// Use two variables to track the largest and second-largest elements as you iterate through the array. Update the second-largest only if you find an element smaller than the largest but larger than the current second-largest.

// Hint 2
// Avoid sorting, as a single traversal O(n) is sufficient to find the second-largest element.
class Solution {
    
    // Function to find the second largest element
    secondLargestElement(nums) {
        let n = nums.length;
        
        // Check if the array has less than 2 elements
        if (n < 2) {
            // Indicating no second largest element is possible
            return -1;
        }
        
        // Sort the array in ascending order
        nums.sort((a, b) => a - b);

        // Largest element will be at last index
        let largest = nums[n - 1];

        let secondLargest = -1;

        // Traverse the sorted array from right to left
        for (let i = n - 2; i >= 0; i--) {

            /* If the current element is not
            equal to the largest element */
            if (nums[i] != largest) {

                /* Assign the current element 
                as the second largest and break */
                secondLargest = nums[i];
                break;
            }
        }

        // Return the second largest element
        return secondLargest;
    }
}

// Example usage
let nums = [1, 2, 4, 6, 7, 5];

// Create an instance of the Solution class
let sol = new Solution();

/* Call the method to find 
the second largest element */
let ans = sol.secondLargestElement(nums);

console.log("Second largest element is:", ans);

// Approach 
// Initialize 2 variables largest, and secondLargest. Initialize secondLargest to -1 as initially there shall be no second largest element.
// Sort the array and update largest with last element of array.
// Now iterate the array from second to last index and if the element is not equal to the largest , update secondLargest to that element and break out once secondLargest is updated. Return the value stored in secondLargest
