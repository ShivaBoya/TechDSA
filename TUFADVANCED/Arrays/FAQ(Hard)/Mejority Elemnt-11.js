// Majority Element-II
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer array nums of size n. Return all elements which appear more than n/3 times in the array. The output can be returned in any order.


// Examples:
// Input: nums = [1, 2, 1, 1, 3, 2]

// Output: [1]

// Explanation: Here, n / 3 = 6 / 3 = 2.

// Therefore the elements appearing 3 or more times is : [1]

// Input: nums = [1, 2, 1, 1, 3, 2, 2]

// Output: [1, 2]

// Explanation: Here, n / 3 = 7 / 3 = 2.

// Therefore the elements appearing 3 or more times is : [1, 2]

// Input: nums = [1, 2, 1, 1, 3, 2, 2, 3](Give the solution sorted in ascending order)

// Output:
// [0, 1]
// [3, 6]
// [1, 2]
// [2, 5]

// Submit
// Constraints:
// n == nums.length.
// 1 <= n <= 105
// -104 <= nums[i] <= 104

// Similar Problems

// Hint 1
// Use two counters to track two potential majority candidates. Count occurrences using a hash map (O(n) space). Collect elements that appear more than n/3 times.

// Hint 2
// "Sort the array (O(n log n)). Scan linearly to find elements occurring more than n/3 times.

class Solution {
    // Function to find majority elements in an array
    majorityElementTwo(nums) {
        // Size of the array
        let n = nums.length;
        
        // List of answers
        let result = [];
        
        for (let i = 0; i < n; i++) {
            /* Checking if nums[i] is not 
            already part of the answer */
            if (result.length === 0 || result[0] !== nums[i]) {
                let cnt = 0;
                for (let j = 0; j < n; j++) {
                    // counting the frequency of nums[i]
                    if (nums[j] === nums[i]) {
                        cnt++;
                    }
                }
                
                // check if frequency is greater than n/3
                if (cnt > Math.floor(n / 3)) {
                    result.push(nums[i]);
                }
            }
            
            // if result size is equal to 2 break out of loop
            if (result.length === 2) {
                break;
            }
        }
        
        // return the majority elements
        return result;
    }
}

let arr = [11, 33, 33, 11, 33, 11];

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.majorityElementTwo(arr);

// Print the majority elements found
console.log("The majority elements are: " + ans.join(" "));


// Approach 
// Iterate in the array to select the elements of the array one by one. Now, for each unique element, run another loop and count its occurrence in the given array. If any element occurs more than the floor of (N/3), include it in our answer.
// While traversing if any element that is already included in our answer is found, just skip it. When the answer array size is already 2, break out of loop, as there cant be more than 2 elements.
// Return the answer array or -1 if no such element is found.

// Complexity Analysis 
// Time Complexity: O(N2), where N is the size of the array. As for every element of the array the inner loop runs for N times.

// Space Complexity: O(1) the space used is so small that it can be considered constant.
