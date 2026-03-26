// Find the smallest divisor
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of integers nums and an integer limit as the threshold value, find the smallest positive integer divisor such that upon dividing all the elements of the array by this divisor, the sum of the division results is less than or equal to the threshold value.

// Each result of the division is rounded up to the nearest integer greater than or equal to that element.


// Examples:
// Input: nums = [1, 2, 3, 4, 5], limit = 8

// Output: 3

// Explanation: We can get a sum of 15(1 + 2 + 3 + 4 + 5) if we choose 1 as a divisor. 

// The sum is 9(1 + 1 + 2 + 2 + 3) if we choose 2 as a divisor. Upon dividing all the elements of the array by 3, we get 1,1,1,2,2 respectively. Now, their sum is equal to 7 <= 8 i.e. the threshold value. So, 3 is the minimum possible answer.

// Input: nums = [8,4,2,3], limit = 10

// Output: 2

// Explanation: If we choose 1, we get 17 as the sum. If we choose 2, we get 9 (4+2+1+2) <= 10 as the answer. So, 2 is the answer.

// Input: nums = [8,4,2,3], limit = 4

// Output:
// 2
// 8
// 4
// 3

// Submit
// Constraints:
// 1 <= nums.length <= 5 * 104
//  1 <= nums[i] <= 106
//  nums.length <= limit <= 106

// Hint 1
// The task is to find the smallest positive integer divisor, d, such that the sum of ceil(nums[i]/d) across all elements of the array nums is less than or equal to a given threshold.

// Hint 2
// The divisor lies in the range [1,max(nums)]. Use binary search to efficiently find the smallest d. For a midpoint mid, calculate the sum of ceil(nums[i]/mid).



//Linear Search
class Solution {
    // Function to find the smallest divisor
    smallestDivisor(nums, limit) {
        // Size of array
        let n = nums.length;

        // Find the maximum element in nums
        let maxi = Math.max(...nums);

        // Find the smallest divisor
        for (let d = 1; d <= maxi; d++) {
            let sum = 0;

            /* Calculate the sum of ceil
            (nums[i] / d) for all elements */
            for (let i = 0; i < n; i++) {
                sum += Math.ceil(nums[i] / d);
            }

            // Check if the sum is <= limit
            if (sum <= limit)
                return d;
        }

        // Return -1 if no valid divisor found
        return -1;
    }
}

let arr = [1, 2, 3, 4, 5];
let limit = 8;

// Create an object of the Solution class
let sol = new Solution();

let ans = sol.smallestDivisor(arr, limit);

// Print the result
console.log(`The minimum divisor is: ${ans}`);





//Binary Search
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20the%20smallest%20divisor/1.png-swjLvV70

https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20the%20smallest%20divisor/2.png-9IaQMl8e

https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20the%20smallest%20divisor/3.png-OXo826A3

class Solution {
    /* Helper function to find the 
    summation of division values*/
    sumByD(nums, limit) {
        // Size of array
        const n = nums.length; 
        
        // Find the summation of division values
        let sum = 0;
        for (let i = 0; i < n; i++) {
            sum += Math.ceil(nums[i] / limit);
        }
        return sum;
    }

    // Function to find the smallest divisor
    smallestDivisor(nums, limit) {
        const n = nums.length;
        if (n > limit) return -1;
        
        // Initialize binary search bounds
        let low = 1, high = Math.max(...nums);

        // Apply binary search
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            if (this.sumByD(nums, mid) <= limit) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        //Return the answer
        return low;
    }
}

function main() {
    const nums = [1, 2, 3, 4, 5];
    const limit = 8;

    // Create an object of the Solution class
    const sol = new Solution();

    const ans = sol.smallestDivisor(nums, limit);

    // Print the result
    console.log(`The minimum divisor is: ${ans}`);
}
main();
