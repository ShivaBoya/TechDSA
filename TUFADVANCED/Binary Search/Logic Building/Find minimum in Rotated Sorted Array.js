// Find minimum in Rotated Sorted Array
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums of size N, sorted in ascending order with distinct values, and then rotated an unknown number of times (between 1 and N), find the minimum element in the array.


// Examples:
// Input : nums = [4, 5, 6, 7, 0, 1, 2, 3]

// Output: 0

// Explanation: Here, the element 0 is the minimum element in the array.

// Input : nums = [3, 4, 5, 1, 2]

// Output: 1

// Explanation:Here, the element 1 is the minimum element in the array.

// Input : nums = [4, 5, 6, 7, -7, 1, 2, 3]

// Output:
// 7
// -7
// 1
// 0

// Submit
// Constraints:
// n == nums.length
//  1 <= n <= 104
//  -104 <= nums[i] <= 104
//  All the integers of nums are unique.
//  nums is sorted and rotated between 1 and n times.

// Similar Problems

// Hint 1
// A rotated sorted array contains two sorted segments, with the rotation causing a discontinuity. The smallest element (minimum) is the pivot point where the rotation occurs. The minimum element is the only one smaller than its previous element (except at index 0, where it is compared to the last element).

// Hint 2
// "Compare the middle element (nums[mid]) with the rightmost element (nums[high]): If nums[mid] > nums[high], the minimum lies in the right half (low = mid + 1). If nums[mid] <= nums[high], the minimum lies in the left half (high = mid)."


//Linear Search

class Solution {
    // Function to find minimum element in an array
    findMin(arr) {
        // Initialize mini to maximum infinity value
        let mini = Infinity; 
        for (let num of arr) {
            
            /* Update mini with the 
            smaller of mini and num*/
            mini = Math.min(mini, num); 
        }
        // Return the minimum element found
        return mini; 
    }
}

let arr = [4, 5, 6, 7, 0, 1, 2, 3];

// Create an object of the Solution class
let sol = new Solution(); 

let ans = sol.findMin(arr);  

// Print the result
console.log("The minimum element is:", ans); 
//Binary Search
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//K.png-Kubsd8nL
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//K%20(1).png-SQA3Fbk6
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//K%20(2).png-SuU7wPgQ
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building//K%20(3).png-bugGrEvT



class Solution {
    /* Function to find minimum element
       in a rotated sorted array */
    findMin(arr) {
        // Initialize low and high indices
        let low = 0, high = arr.length - 1;
        
        // Initialize ans to maximum integer value
        let ans = Infinity;
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            
            // Check if left part is sorted
            if (arr[low] <= arr[mid]) {
                /* Update ans with minimum 
                   of ans and arr[low] */
                ans = Math.min(ans, arr[low]);
                
                // Move to the right part
                low = mid + 1;
            } else {
                /* Update ans with minimum 
                   of ans and arr[mid] */
                ans = Math.min(ans, arr[mid]);
                
                // Move to the left part
                high = mid - 1;
            }
        }
        // Return the minimum element found
        return ans;
    }
}

let arr = [4, 5, 6, 7, 0, 1, 2, 3];

//Create an instance of the Solution class
let sol = new Solution();

let ans = sol.findMin(arr);

console.log("The minimum element is:", ans);




