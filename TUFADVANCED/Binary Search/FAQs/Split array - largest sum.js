// Split array - largest sum
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer array a of size n and an integer k. Split the array a into k non-empty subarrays such that the largest sum of any subarray is minimized. Return the minimized largest sum of the split.


// Examples:
// Input: a = [1, 2, 3, 4, 5], k = 3

// Output:6

// Explanation: There are many ways to split the array a[] into k consecutive subarrays. The best way to do this is to split the array a[] into [1, 2, 3], [4], and [5], where the largest sum among the three subarrays is only 6.

// Input: a = [3,5,1], k = 3

// Output: 5

// Explanation: There is only one way to split the array a[] into 3 subarrays, i.e., [3], [5], and [1]. The largest sum among these subarrays is 5.

// Input: a = [1, 2, 3, 4, 5], k = 2

// Output:
// 9
// 7
// 10
// 8

// Submit
// Constraints:
//  1 ≤ n ≤ 104
//  1 ≤ k ≤ n
//  1 ≤ a[i] ≤ 104

// Hint 1
// Use binary search to find the smallest possible value of the maximum subarray sum.

// Hint 2
// "If mid is feasible (subarrays can be formed with a maximum sum ≤mid), search for a smaller maximum sum (high=mid). If mid is not feasible, search for a larger maximum sum (low=mid+1)."
https://static.takeuforward.org/premium/Binary%20Search/FAQs/Split%20array%20-%20largest%20sum/1.png-YQHMl-gi
https://static.takeuforward.org/premium/Binary%20Search/FAQs/Split%20array%20-%20largest%20sum/2.png-OawwTzbl
https://static.takeuforward.org/premium/Binary%20Search/FAQs/Split%20array%20-%20largest%20sum/3.png-zQBvj9u_




class Solution {
    /* Function to count partitions such 
    that each partition has sum <= maxSum*/
    countPartitions(a, maxSum) {
        let n = a.length;
        let partitions = 1;
        let subarraySum = 0;

        for (let i = 0; i < n; i++) {
            if (subarraySum + a[i] <= maxSum) {
                // Add element to the current subarray
                subarraySum += a[i];
            } else {
                // Start a new subarray with current element
                partitions++;
                subarraySum = a[i];
            }
        }

        return partitions;
    }

    /* Function to find the largest minimum 
    subarray sum with at most k partitions*/
    largestSubarraySumMinimized(a, k) {
        
        // Initialize binary search boundaries
        let low = Math.max(...a); 
        let high = a.reduce((acc, curr) => acc + curr, 0); 

        // Apply binary search
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            let partitions = this.countPartitions(a, mid);

            if (partitions > k) {
                /* If partitions exceed k, increase 
                the minimum possible subarray sum*/
                low = mid + 1;
            } else {
                /* If partitions are within k, try to 
                minimize the subarray sum further*/
                high = mid - 1;
            }
        }

        /* After binary search, 'low' will be
        the largest minimum subarray sum with
        at most k partitions*/
        return low;
    }
}

const a = [10, 20, 30, 40];
const k = 2;

//Create an instance of Solution class
const sol = new Solution();

// Print the answer
console.log("The answer is:", sol.largestSubarraySumMinimized(a, k));
