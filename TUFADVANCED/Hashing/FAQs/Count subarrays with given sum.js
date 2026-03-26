// Count subarrays with given sum
// 100
// Medium
// Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.


// Examples:
// Input: nums = [1, 1, 1], k = 2

// Output: 2

// Explanation: In the given array [1, 1, 1], there are two subarrays that sum up to 2: [1, 1] and [1, 1]. Hence, the output is 2.

// Input: nums = [1, 2, 3], k = 3

// Output: 2

// Explanation: In the given array [1, 2, 3], there are two subarrays that sum up to 3: [1, 2] and [3]. Hence, the output is 2.

// Input: nums = [3, 1, 2, 4], k = 6

// Output:
// 0
// 2
// 1
// 4

// Submit
// Constraints:
//    1 <= nums.length <= 105
//    -1000 <= nums[i] <= 1000
//    -107 <= k <= 107

//Brute


class Solution {
    subarraySum(nums, k) {
        let n = nums.length;
        // Number of subarrays
        let cnt = 0;

        // starting index i
        for (let i = 0; i < n; i++) {
            // ending index j
            for (let j = i; j < n; j++) {

                // calculate the sum of subarray [i...j]
                let sum = 0;
                for (let K = i; K <= j; K++)
                    sum += nums[K];

                // Increase the count if sum == k:
                if (sum == k)
                    cnt++;
            }
        }
        return cnt;
    }
}

const solution = new Solution();
const nums = [3, 1, 2, 4];
const k = 6;
// Function call to find the result
const cnt = solution.subarraySum(nums, k);
console.log("The number of subarrays is:", cnt);


//Better


class Solution {
    subarraySum(nums, k) {
        let n = nums.length;
        // Number of subarrays
        let count = 0;

        // starting index
        for (let startIndex = 0; startIndex < n; startIndex++) {
            let currentSum = 0;
            // ending index
            for (let endIndex = startIndex; endIndex < n; endIndex++) {
                // calculate the sum of subarray [startIndex...endIndex]
                // sum of [startIndex..endIndex-1] + nums[endIndex]
                currentSum += nums[endIndex];

                // Increase the count if currentSum == k:
                if (currentSum == k)
                    count++;
            }
        }
        return count;
    }
}

const solution = new Solution();
const nums = [3, 1, 2, 4];
const k = 6;
// Function call to find the result
const count = solution.subarraySum(nums, k);
console.log("The number of subarrays is:", count);


//Optimal
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20sum-dup/e1.png-A8cWgvBj
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20sum-dup/e2.png-wPdb3qTl
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20sum-dup/e3.png-dRJkivEh
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20sum-dup/e4.png-1QOGEJaQ



class Solution {
    subarraySum(nums, k) {
        let n = nums.length;
        let prefixSumMap = new Map();
        let currentPrefixSum = 0, subarrayCount = 0;

        // Setting 0 in the map.
        prefixSumMap.set(0, 1);
        for (let i = 0; i < n; i++) {
            // Add current element to prefix sum:
            currentPrefixSum += nums[i];

            /* Calculate the value to remove
            (currentPrefixSum - k)*/
            let sumToRemove = currentPrefixSum - k;

            /* Add the number of subarrays 
            with the sum to be removed*/
            subarrayCount += prefixSumMap.get(sumToRemove) || 0;

            /* Update the count of current 
            prefix sum in the map*/
            prefixSumMap.set(currentPrefixSum, (prefixSumMap.get(currentPrefixSum) || 0) + 1);
        }
        return subarrayCount;
    }
}

const solution = new Solution();
const nums = [3, 1, 2, 4];
const k = 6;
// Function call to get the result
const subarrayCount = solution.subarraySum(nums, k);
console.log("The number of subarrays is:", subarrayCount);
