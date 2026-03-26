// Count subarrays with given xor K
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array of integers nums and an integer k, return the total number of subarrays whose XOR equals to k.


// Examples:
// Input : nums = [4, 2, 2, 6, 4], k = 6



// Output : 4



// Explanation : The subarrays having XOR of their elements as 6 are [4, 2],  [4, 2, 2, 6, 4], [2, 2, 6], and [6]

// Input :nums = [5, 6, 7, 8, 9], k = 5



// Output : 2



// Explanation : The subarrays having XOR of their elements as 5 are [5] and [5, 6, 7, 8, 9]

// Input : nums = [5, 2, 9], k = 7

// Output:
// 0
// 2
// 4
// 1

// Submit
// Constraints:
//   1 <= nums.length <= 105
//   1 <= nums[i] <= 109
//   1 <= k <= 109

// Similar Problems

// Hint 1
// Use a hash map to store the frequency of prefix XOR values encountered so far. This allows efficient computation of subarrays with a given XOR sum.

// Hint 2
// For a subarray ending at index i, if prefixXOR[i]⊕k exists in the hash map, it means there is a subarray whose XOR is k. For each index, count the subarrays ending at that index that satisfy the XOR condition and update the hash

//Brute

class Solution {
    // Function to count the number of subarrays with XOR k
    subarraysWithXorK(nums, k) {
        const n = nums.length;
        let cnt = 0;

        // Step 1: Generate subarrays
        for (let i = 0; i < n; i++) {
            for (let j = i; j < n; j++) {
                let xorr = 0;
                /* Step 2: Calculate XOR of 
                   all elements in the subarray */
                for (let K = i; K <= j; K++) {
                    xorr ^= nums[K];
                }
                // Step 3: Check XOR and count
                if (xorr === k) cnt++;
            }
        }
        return cnt;
    }
}

const a = [4, 2, 2, 6, 4];
const k = 6;

// Create an instance of the Solution class
const solution = new Solution();

// Function call to get the result
const ans = solution.subarraysWithXorK(a, k);

console.log("The number of subarrays with XOR k is:", ans);


//better


class Solution {
    // Function to count the number of subarrays with XOR k
    subarraysWithXorK(nums, k) {
        const n = nums.length;
        let cnt = 0;

        // Step 1: Generate subarrays
        for (let i = 0; i < n; i++) {
            let xorr = 0;
            for (let j = i; j < n; j++) {
                /* Step 2: Calculate XOR of
                   all elements in the subarray */
                xorr ^= nums[j];

                // Step 3: Check XOR and count
                if (xorr === k) cnt++;
            }
        }
        return cnt;
    }
}

const a = [4, 2, 2, 6, 4];
const k = 6;

// Create an instance of the Solution class
const solution = new Solution();

// Function call to get the result
const ans = solution.subarraysWithXorK(a, k);

console.log("The number of subarrays with XOR k is:", ans);


//Optimal
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20xor%20K-dup/1.svg-dV5twSFk
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20xor%20K-dup/2.svg-_FqOKJ75
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20xor%20K-dup/3.svg-P3AIhNQG
https://static.takeuforward.org/premium/Hashing/FAQs/Count%20subarrays%20with%20given%20xor%20K-dup/4.svg-hLSZLuiE


class Solution {
    subarraysWithXorK(nums, k) {
        const n = nums.length;
        let xr = 0;
        const mpp = new Map();
        // setting the value of 0.
        mpp.set(xr, (mpp.get(xr) || 0) + 1);
        let cnt = 0;

        for (let i = 0; i < n; i++) {
            // prefix XOR till index i:
            xr = xr ^ nums[i];

            // By formula: x = xr ^ k:
            const x = xr ^ k;

            // add the occurrence of xr ^ k to the count:
            cnt += mpp.get(x) || 0;

            // Insert the prefix xor till index i into the map:
            mpp.set(xr, (mpp.get(xr) || 0) + 1);
        }
        return cnt;
    }
}

const a = [4, 2, 2, 6, 4];
const k = 6;

// Create an instance of the Solution class
const solution = new Solution();

// Function call to get the result
const ans = solution.subarraysWithXorK(a, k);

console.log("The number of subarrays with XOR k is:", ans);

