// Longest subarray with sum K
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array nums of size n and an integer k, find the length of the longest sub-array that sums to k. If no such sub-array exists, return 0.


// Examples:
// Input: nums = [10, 5, 2, 7, 1, 9],  k=15

// Output: 4

// Explanation: The longest sub-array with a sum equal to 15 is [5, 2, 7, 1], which has a length of 4. This sub-array starts at index 1 and ends at index 4, and the sum of its elements (5 + 2 + 7 + 1) equals 15. Therefore, the length of this sub-array is 4.

// Input: nums = [-3, 2, 1], k=6

// Output: 0

// Explanation: There is no sub-array in the array that sums to 6. Therefore, the output is 0.

// Input: nums = [-1, 1, 1], k=1

// Output:
// 2
// 4
// 3
// 1

// Submit
// Constraints:
//  1<=n<=105
//  -105<=nums[i]<=105
//  -109<= k<=109

// Hint 1
// Use a hash map to store the prefix sum of the array at each index. This helps efficiently track subarrays that sum to k.

// Hint 2
// For each index i, calculate the prefix sum up to that point. If the prefix sum minus k exists in the hash map, the subarray between those indices sums to k

//brute


class Solution {
    longestSubarray(nums, k) {
        const n = nums.length;
        let maxLength = 0;

        // starting index
        for (let startIndex = 0; startIndex < n; startIndex++) {
            // ending index
            for (let endIndex = startIndex; endIndex < n; endIndex++) {
                /* add all the elements of 
                   subarray = nums[startIndex...endIndex] */
                let currentSum = 0;
                for (let i = startIndex; i <= endIndex; i++) {
                    currentSum += nums[i];
                }

                if (currentSum === k) {
                    maxLength = Math.max(maxLength, endIndex - startIndex + 1);
                }
            }
        }
        return maxLength;
    }
}

const nums = [-1, 1, 1];
const k = 1;

// Create an instance of the Solution class
const solution = new Solution();
// Function call to get the result
const length = solution.longestSubarray(nums, k);

console.log("The length of the longest subarray is:", length);


//Optimal
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/1.svg-frqWZTwt
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/2.svg-sG3OHCSm
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/3.svg-lrsdEoEK
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/4.svg-aQBxVHID
//Dry run
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/a1.svg-F2i35tSJ
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/a2.svg-wFzsDdLk
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/a3.svg-zrE56Vfm
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/a4.svg-jSp67Z82
https://static.takeuforward.org/premium/Hashing/FAQs/Longest%20subarray%20with%20sum%20K-dup/a5.svg-fKzBTt5o


class Solution {
    longestSubarray(nums, k) {
        const n = nums.length;

        const preSumMap = new Map();
        let sum = 0;
        let maxLen = 0;
        for (let i = 0; i < n; i++) {
            // calculate the prefix sum till index i
            sum += nums[i];

            // if the sum equals k, update maxLen
            if (sum === k) {
                maxLen = Math.max(maxLen, i + 1);
            }

            // calculate the sum of remaining part i.e., sum - k
            const rem = sum - k;

            // calculate the length and update maxLen
            if (preSumMap.has(rem)) {
                const len = i - preSumMap.get(rem);
                maxLen = Math.max(maxLen, len);
            }

            // update the map if sum is not already present
            if (!preSumMap.has(sum)) {
                preSumMap.set(sum, i);
            }
        }

        return maxLen;
    }
}

const nums = [-1, 1, 1];
const k = 1;

// Create an instance of the Solution class
const solution = new Solution();
// Function call to get the result
const len = solution.longestSubarray(nums, k);

console.log("The length of the longest subarray is:", len);

