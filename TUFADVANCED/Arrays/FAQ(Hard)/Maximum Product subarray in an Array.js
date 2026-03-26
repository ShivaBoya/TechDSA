// Maximum Product Subarray in an Array
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer array nums. Find the subarray with the largest product, and return the product of the elements present in that subarray.



// A subarray is a contiguous non-empty sequence of elements within an array.


// Examples:
// Input: nums = [4, 5, 3, 7, 1, 2]

// Output: 840

// Explanation: The largest product is given by the whole array itself

// Input: nums = [-5, 0, -2]

// Output: 0

// Explanation: The largest product is achieved with the following subarrays [0], [-5, 0], [0, -2], [-5, 0, -2].

// Input: nums = [1, -2, 3, 4, -4, -3]

// Output:
// 12
// 96
// 144
// 288

// Submit
// Constraints:
// 1 <= nums.length <= 104
// -10 <= nums[i] <= 10
// -109 <= product of any prefix or suffix of nums <= 109

// Similar Problems

// House Robber


// Hint 1
// While iterating from left to right, maintain a running prefix product. If the running product becomes 0, reset it to 1, because the product of any subarray including 0 is 0, and a new subarray can start after it.

// Hint 2
// To account for cases where a negative number at the beginning could be part of the maximum product, also iterate from right to left and track the suffix product.

class Solution {
    // Function to find the maximum product subarray
    maxProduct(nums) {
        //Initialize result to minimum possible integer
        let result = Number.MIN_SAFE_INTEGER;

        // Iterate through all subarrays using two nested loops
        for (let i = 0; i < nums.length; i++) {
            for (let j = i; j < nums.length; j++) {
                let prod = 1;

                // Calculate product of subarray 
                for (let k = i; k <= j; k++) {
                    prod *= nums[k];
                }

                // Update the result with maximum product found
                result = Math.max(result, prod);
            }
        }

        // Return the maximum product found 
        return result;
    }

    static main() {
        const nums = [4, 5, 3, 7, 1, 2];

        // Create an instance of Solution class
        let sol = new Solution();

        let maxProd = sol.maxProduct(nums);

        // Print the result
        console.log("The maximum product subarray:", maxProd);
    }
}

// Call the main function to test the Solution class
Solution.main();


// Approach
// Iterate in the array using i which runs from 0 to sizeOfArray - 1, it will basically identify the starting point of the subarrays.
// Now run an inner loop using j from i+1 to sizeOfArray - 1, it will identify the ending point of the subarrays. Inside this loop, iterate again from i to j and multiply elements present in the chosen range.
// Update the maximum product after each iteration and finally, return it.
// Complexity Analysis 
// Time Complexity: O(N3) for using 3 nested loops for finding all possible subarrays and their product. Here N is the size of the array.

// Space Complexity: O(1), as no additional space is used apart from the input array.