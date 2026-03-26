// Majority Element-I
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an integer array nums of size n, return the majority element of the array.



// The majority element of an array is an element that appears more than n/2 times in the array. The array is guaranteed to have a majority element.


// Examples:
// Input: nums = [7, 0, 0, 1, 7, 7, 2, 7, 7]

// Output: 7

// Explanation: The number 7 appears 5 times in the 9 sized array

// Input: nums = [1, 1, 1, 2, 1, 2]

// Output: 1

// Explanation: The number 1 appears 4 times in the 6 sized array

// Input: nums = [-1, -1, -1, -1]

// Output:
// 0
// 1
// -1
// 4

// Submit
// Constraints:
// n == nums.length.
// 1 <= n <= 105
// -104 <= nums[i] <= 104
// One value appears more than n/2 times.

// Similar Problems

// Hint 1
// Keep a count variable while iterating, Increase count when encountering the same candidate. Decrease count when encountering a different number. If count == 0, change candidate. The final candidate will be the majority element.

// Hint 2
// Recursively split the array into halves, find the majority element in each half, if both halves agree, return that element.

class Solution {
    // Function to find the majority element in an array
    majorityElement(nums) {
        
        // Size of the given array
        let n = nums.length;
        
        // Iterate through each element of the array
        for (let i = 0; i < n; i++) {
            
            // Counter to count occurrences of nums[i]
            let cnt = 0; 
            
            // Count the frequency of nums[i] in the array
            for (let j = 0; j < n; j++) {
                if (nums[j] === nums[i]) {
                    cnt++;
                }
            }
            
            // Check if frequency of nums[i] is greater than n/2
            if (cnt > Math.floor(n / 2)) {
                // Return the majority element
                return nums[i]; 
            }
        }
        
        // Return -1 if no majority element is found
        return -1; 
    }
}

function main() {
    let arr = [2, 2, 1, 1, 1, 2, 2];
    
    // Create an instance of Solution class
    let sol = new Solution();
 
    let ans = sol.majorityElement(arr);
    
    // Print the majority element found
    console.log("The majority element is:", ans);
}

// Execute the main function
main();


// Approach 
// Iterate in the array to select the elements of the array one by one. Now, for each element, run another loop and count its occurrence in the given array.
// If any element occurs more than the floor of (N/2), simply return it.


// Complexity Analysis 
// Time Complexity: O(N2), for nested for loops used, where N is the size of the array

// Space Complexity: O(1) as no extra space is used.