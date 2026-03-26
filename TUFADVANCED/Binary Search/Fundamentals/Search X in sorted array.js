// Search X in sorted array
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a sorted array of integers nums with 0-based indexing, find the index of a specified target integer. If the target is found in the array, return its index. If the target is not found, return -1.


// Examples:
// Input: nums = [-1,0,3,5,9,12], target = 9

// Output: 4

// Explanation: The target integer 9 exists in nums and its index is 4

// Input: nums = [-1,0,3,5,9,12], target = 2

// Output: -1

// Explanation: The target integer 2 does not exist in nums so return -1

// Input: nums = [-1,0,3,5,9,12], target = -1

// Output:
// -1
// 1
// 0
// 2

// Submit
// Constraints:
//   1 <= nums.length <= 105
//   -105 < nums[i], target < 105
//   nums is sorted in ascending order.

// Similar Problems

// Hint 1
// Instead of scanning through the array element by element (linear search), leverage the fact that the array is sorted. Divide the search space into halves repeatedly to locate the target. Each step either discards or keeps half the array.

// Hint 2
// Always start by calculating the midpoint of the current search range. If the midpoint value matches the target, you’re done. If it’s smaller, the target must be on the right; if larger, it must be on the left.

//Iterative Sloution
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Search%20X%20in%20sorted%20array/1..png-IOI1HW1X
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Search%20X%20in%20sorted%20array/2.png-huFLBARH



class Solution {
    // Function to find the given target in a sorted array
    search(nums, target) {
        let n = nums.length; // Size of array 
        
        // Pointers to define the search space
        let low = 0, high = n - 1;

        // Until the search space is not empty
        while (low <= high) {
            // Find the middle element
            let mid = Math.floor((low + high) / 2);

            // If it matches the target
            if (nums[mid] === target) 
                return mid;
                
            // If the target is greater than middle element 
            else if (target > nums[mid]) 
                low = mid + 1;
                
            // Otherwise
            else 
                high = mid - 1;
        }

        // If the target is not found
        return -1;
    }
}

// Creating an instance of Solution class
let sol = new Solution();

// Test the function
let a = [-1, 0, 3, 5, 9, 12];
let target = 9;

// Function call to find the given target in a sorted array
let ind = sol.search(a, target);

if (ind === -1) 
    console.log("The target is not present.");
else 
    console.log("The target is at index: " + ind);


 //   Recursive Slotuion
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Search%20X%20in%20sorted%20array/1..png-IOI1HW1X
https://static.takeuforward.org/premium/Binary%20Search/Fundamentals/Search%20X%20in%20sorted%20array/2.png-huFLBARH



class Solution {
    // Helper function to find the target in the given range
    func(nums, low, high, target) {
        // base case
        if(low > high) return -1;

        let ind; // to store the index of target 
        let mid = low + Math.floor((high - low)/2);
        
        // If target is found, return the index 
        if(nums[mid] === target) ind = mid;
        
        // Else if nums[mid] > target, search is left space 
        else if(nums[mid] > target) ind = this.func(nums, low, mid-1, target);
        
        // Else search in right space
        else ind = this.func(nums, mid+1, high, target);

        return ind; // Return the index 
    }
    
    // Function to find the given target in a sorted array
    search(nums, target) {
        let n = nums.length;
        
        // Find the target in the whole array
        return this.func(nums, 0, n-1, target);
    }
}

function main() {
    let a = [-1, 0, 3, 5, 9, 12]; 
    let target = 9; 

    // Creating an instance of Solution class
    let sol = new Solution(); 

    // Function call to find the given target in a sorted array
    let ind = sol.search(a, target); 
    
    if(ind === -1) 
        console.log("The target is not present.");
    else 
        console.log("The target is at index:", ind);
}

main();
