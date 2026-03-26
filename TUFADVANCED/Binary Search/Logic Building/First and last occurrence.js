// First and last occurrence
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If the target is not found in the array, return [-1, -1].


// Examples:
// Input: nums = [5, 7, 7, 8, 8, 10], target = 8

// Output: [3, 4]

// Explanation:The target is 8, and it appears in the array at indices 3 and 4, so the output is [3,4]

// Input: nums = [5, 7, 7, 8, 8, 10], target = 6

// Output: [-1, -1]

// Expalantion: The target is 6, which is not present in the array. Therefore, the output is [-1, -1].

// Input: nums = [5, 7, 7, 8, 8, 10], target = 5

// Output:
// [1, 1]
// [0, 1]
// [1, 2]
// [0, 0]

// Submit
// Constraints:
//   0 <= nums.length <= 105
//   -109 <= nums[i] <= 109
//   nums is a non-decreasing array.
//   -109 <= target <= 109

// Hint 1
// "Perform two separate binary searches: One to find the first occurrence of the target. Another to find the last occurrence of the target."

// Hint 2
// "To find the first occurrence, move the search to the left half even after finding the target. To find the last occurrence, move the search to the right half after finding the target."

//Linear Search

class Solution {
    searchRange(nums, target) {
        // Initialize variables to store first and last occurrences
        let first = -1, last = -1;

        // Iterate through the array
        for (let i = 0; i < nums.length; i++) {
            // Check if current element is the target
            if (nums[i] === target) {
                if (first === -1)
                    first = i; 
                last = i; 
            }
        }

        // Return the results as an array
        return [first, last];
    }
}

// Example usage
const nums = [5, 7, 7, 8, 8, 10];
const target = 8;

// Create an instance of the Solution class
const sol = new Solution();

// Function call to find the first and last occurrences
const result = sol.searchRange(nums, target);

console.log(`The first and last occurrences are at indices: ${result[0]} and ${result[1]}`);


//Using Bounds

class Solution {
    // Function to find the lower bound of the target
    lowerBound(nums, target) {
        let low = 0, high = nums.length - 1;
        let ans = nums.length;

        // Applying binary search algorithm
        while(low <= high) {
            let mid = Math.floor((low + high) / 2);

            /*  If the middle element is greater than
                or equal to the target element update 
                the answer as mid and eliminate the right half  */
            if(nums[mid] >= target) {
                ans = mid;  
                high = mid - 1;  
            }

            /*  If the middle element is smaller than
                the target element then we eliminate 
                the left half  */ 
            else {
                low = mid + 1; 
            }
        }
        return ans;
    }

    // Function to find the upper bound of the target
    upperBound(nums, target) {
        let low = 0, high = nums.length - 1;
        let ans = nums.length;

        // Applying binary search algorithm
        while(low <= high) {
            let mid = Math.floor((low + high) / 2);

            /*  If the middle element is greater than
                the target element update the answer 
                as mid and eliminate the right half  */
            if(nums[mid] > target) {
                ans = mid;  
                high = mid - 1;  
            } 
            /*  If the middle element is greater than
                or equal to the target element 
                eliminate the right half  */ 
            else {
                low = mid + 1;
            }
        }
        return ans;
    }

    // Function to find the first and last occurrences of the target
    searchRange(nums, target) {
        // Function call to find the first occurrence (lower bound)
        let firstOcc = this.lowerBound(nums, target);

        // Check if the target is present in the array or not
        if(firstOcc == nums.length || nums[firstOcc] != target) return [-1, -1]; 

        // Function call to find the last occurrence (upper bound)
        let lastOcc = this.upperBound(nums, target) - 1;  
        
        return [firstOcc, lastOcc];  
    }
}

let nums = [5, 7, 7, 8, 8, 10];
let target = 8;

// Create an instance of the Solution class
let sol = new Solution();

// Function call to find the first and last occurrences
let result = sol.searchRange(nums, target);

console.log("The first and last occurrences are at indices:", result[0], "and", result[1]);