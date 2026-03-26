// Minimum days to make M bouquets
// 100
// Medium
// Companies
// Hint
// IFQ
// Given n roses and an array nums where nums[i] denotes that the 'ith' rose will bloom on the nums[i]th day, only adjacent bloomed roses can be picked to make a bouquet. Exactly k adjacent bloomed roses are required to make a single bouquet. Find the minimum number of days required to make at least m bouquets, each containing k roses. Return -1 if it is not possible.


// Examples:
// Input: n = 8, nums = [7, 7, 7, 7, 13, 11, 12, 7], m = 2, k = 3

// Output: 12

// Explanation: On the 12th the first 4 flowers and the last 3 flowers would have already bloomed. So, we can easily make 2 bouquets, one with the first 3 and another with the last 3 flowers.

// Input: n = 5, nums = [1, 10, 3, 10, 2], m = 3, k = 2

// Output: -1

// Explanation: If we want to make 3 bouquets of 2 flowers each, we need at least 6 flowers. But we are given only 5 flowers, so, we cannot make the bouquets.

// Input: n = 5, nums = [1, 10, 3, 10, 2], m = 3, k = 1

// Output:
// 10
// 1
// 2
// 3

// Submit
// Constraints:
//  1 <= n <= 105
//  1 <= nums[i] <= 109
//  1 <= m <= 106
//  1 <= k <= n

// Hint 1
// "Use binary search to determine the smallest d within the range [1,max(nums)]. For each mid-point d, simulate the blooming process to check if at least m bouquets can be formed."

// Hint 2
// On a given day d, a rose is considered bloomed if nums[i]≤d. Traverse the array and count adjacent bloomed roses. If k adjacent roses are found, form one bouquet and reset the count. Repeat until m bouquets are formed or the array is exhausted.



//Linear Search
class Solution {
    /* Function to check if it's possible to make
    m bouquets with k flowers each on day */
    possible(nums, day, m, k) {
        let n = nums.length;
        
        // Count of flowers bloomed
        let cnt = 0;
        
        // Count of bouquets formed
        let noOfB = 0;

        // Count number of bouquets that can be formed
        for (let i = 0; i < n; i++) {
            if (nums[i] <= day) {
                // Increment flower count
                cnt++;
            } else {
                /* Calculate number of bouquets
                   formed with flowers <= day */
                noOfB += Math.floor(cnt / k);
                
                // Reset flower count
                cnt = 0;
            }
        }
        // Add remaining flowers as a bouquet
        noOfB += Math.floor(cnt / k);

        /* Return true if enough 
           bouquets can be formed */
        return noOfB >= m;
    }

    /* Function to find the earliest day to
    make m bouquets of k flowers each */
    roseGarden(n, nums, k, m) {
        /* Calculate the minimum 
           number of flowers required */
        let val = m * k;
        
        /* Impossible case: not enough 
           flowers to make m bouquets */
        if (val > n) return -1;
        
        /* Find maximum and minimum
           bloom days in the array */
        let mini = Infinity, maxi = -Infinity;
        for (let i = 0; i < n; i++) {
            mini = Math.min(mini, nums[i]);
            maxi = Math.max(maxi, nums[i]);
        }

        /* Linear search to find the
        earliest day to make m bouquets */
        for (let i = mini; i <= maxi; i++) {
            if (this.possible(nums, i, m, k)) {
                return i;
            }
        }
        // Return -1 if no such day exists
        return -1;
    }
}

function main() {
    let arr = [7, 7, 7, 7, 13, 11, 12, 7];
    
    let n = arr.length;
    
    // Number of flowers per bouquet
    let k = 3;
    
    // Number of bouquets needed
    let m = 2;

    // Create an instance of the Solution class
    let sol = new Solution();
    
    let ans = sol.roseGarden(n, arr, k, m);
    if (ans == -1) {
        console.log("We cannot make m bouquets.");
    } else {
        console.log("We can make bouquets on day " + ans);
    }
}

main();



//Binary search
https://static.takeuforward.org/premium/Binary%20Search/On%20answers//K%20(7).png-MsSSUFA0
https://static.takeuforward.org/premium/Binary%20Search/On%20answers//K%20(8).png-g5x0NmsQ
https://static.takeuforward.org/premium/Binary%20Search/On%20answers//K%20(9).png-Lxzx0RFO
https://static.takeuforward.org/premium/Binary%20Search/On%20answers//K%20(10).png-CpiMMQtw


class Solution {
    /* Function to check if it's possible to make
    m bouquets with k flowers each on day */
    possible(nums, day, m, k) {
        let n = nums.length;
        
        // Count of flowers bloomed
        let cnt = 0;
        
        // Count of bouquets formed
        let noOfB = 0;

        // Count number of bouquets that can be formed
        for (let i = 0; i < n; i++) {
            if (nums[i] <= day) {
                // Increment flower count
                cnt++;
            } else {
                /* Calculate number of bouquets
                   formed with flowers <= day */
                noOfB += Math.floor(cnt / k);
                
                // Reset flower count
                cnt = 0;
            }
        }
        // Add remaining flowers as a bouquet
        noOfB += Math.floor(cnt / k);

        /* Return true if enough 
           bouquets can be formed */
        return noOfB >= m;
    }

    /*Function to find the earliest day to
    make m bouquets of k flowers each */
    roseGarden(n, nums, k, m) {
        /* Calculate the minimum 
           number of flowers required */
        let val = m * k;
        
        /* Impossible case: not enough 
           flowers to make m bouquets */
        if (val > n) return -1;
        
        /* Find maximum and minimum
           bloom days in the array */
        let mini = Infinity, maxi = -Infinity;
        for (let i = 0; i < n; i++) {
            mini = Math.min(mini, nums[i]);
            maxi = Math.max(maxi, nums[i]);
        }

        /* Binary search to find the
           earliest day to make m bouquets */
        let left = mini, right = maxi, ans = -1;
        while (left <= right) {
            
            // Calculate the middle day
            let mid = left + Math.floor((right - left) / 2);
            
            /* Check if it's possible to 
               make m bouquets on day mid */
            if (this.possible(nums, mid, m, k)) {
                
                // Update the answer to mid
                ans = mid;
                
                // Try for a smaller day
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        
        /* Return the earliest day or
        -1 if no such day exists */
        return ans;
    }
}

function main() {
    let arr = [7, 7, 7, 7, 13, 11, 12, 7];
    
    let n = arr.length;
    
    // Number of flowers per bouquet
    let k = 3;
    
    // Number of bouquets needed
    let m = 2;

    // Create an instance of the Solution class
    let sol = new Solution();
    
    let ans = sol.roseGarden(n, arr, k, m);
    if (ans == -1) {
        console.log("We cannot make m bouquets.");
    } else {
        console.log("We can make bouquets on day " + ans);
    }
}

main();
