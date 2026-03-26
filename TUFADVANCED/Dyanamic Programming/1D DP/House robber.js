// House robber
// 100
// Medium
// Companies
// Hint
// IFQ
// A robber is targeting to rob houses from a street. Each house has security measures that alert the police when two adjacent houses are robbed. The houses are arranged in a circular manner, thus the first and last houses are adjacent to each other.



// Given an integer array money, where money[i] represents the amount of money that can be looted from the (i+1)th house. Return the maximum amount of money that the robber can loot without alerting the police.


// Examples:
// Input: money = [2, 1, 4, 9]

// Output: 10

// Explanation: [2, 1, 4, 9] The underlined houses would give the maximum loot.

// Note that we cannot loot the 1st and 4th houses together.

// Input: money = [1, 5, 2, 1, 6]

// Output: 11

// Explanation: [1, 5, 2, 1, 6] The underlined houses would give the maximum loot.

// Input: money = [9, 4, 1, 8]

// Output:
// 17
// 13
// 12
// 9

// Submit
// Constraints:
// 1 <= money.length <= 105
// 0 <= money[i] <= 1000

// Similar Problems

// Hint 1
// "Since house 1 and house n are adjacent, we must solve the problem in two separate cases: Exclude the first house and rob from houses [1:n]. Exclude the last house and rob from houses [0:n-1]. This ensures that we never pick both the first and last houses together."

// Hint 2
// "Using dynamic programming (O(n)), we store the results in a dp[] array to avoid redundant calculations. Further optimization reduces space complexity from O(n) to O(1), by storing only the last two computed values




//Recursin
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-ukZ2qHTt

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-fKLvvUt2

https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-8_pyFKEV




class Solution {
    //Function to solve the problem using recursion
    func(ind, arr) {
        // Base cases
        if (ind === 0) {
            return arr[ind];
        }
        if (ind < 0) {
            return 0;
        }
        
        // Choosing the current element
        let pick = arr[ind] + this.func(ind - 2, arr);
        
        // Skipping the current element
        let nonPick = 0 + this.func(ind - 1, arr);
        
        // Return the maximum
        return Math.max(pick, nonPick);
    }
    
    houseRobber(money) {
        let n = money.length;
        let arr1 = [];
        let arr2 = [];
        
        // If array has only one element, return that
        if (n === 1) {
            return money[0];
        }
        
        for (let i = 0; i < n; i++) {
            /* Store every element in 
            arr1 except the last element*/
            if (i !== n - 1) {
                arr1.push(money[i]);
            }
            
            /* Store every element in arr2
            except the first element*/
            if (i !== 0) {
                arr2.push(money[i]);
            }
        }
        
        let ans1 = this.func(arr1.length - 1, arr1);
        let ans2 = this.func(arr2.length - 1, arr2);
        
        // Return the maximum of ans1 and ans2
        return Math.max(ans1, ans2);
    }
}

let arr = [1, 5, 1, 2, 6];

//Create an instance of Solution class
let sol = new Solution();

console.log(sol.houseRobber(arr));


// Note:
// The space complexity can be optimized by using two pointers (start and end indices) to represent the subarrays within the original array without creating additional copies. Using start and end pointers will reduce the extra space complexity from O(n) to O(1), making the solution more memory-efficient.
// Complexity Analysis: 
// Time Complexity: O(2N) + O(2N), where N is the given size of array. This is because each call branches into two more calls, leading to an exponential growth in the number of calls and the recursive function is being called twice.

// Space Complexity:O(N) + O(N) + O(N) + O(N). As two additional array is being used and an extra O(N) + O(N) because the maximum depth of the recursion stack can go up to N, and the function is being called twice.


//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/House%20robber/-Y2CGxqGJ

class Solution {
    /* Function to solve the problem 
    using with memoization*/
    func(ind, arr, dp) {
        // Base cases
        if (ind === 0)
            return arr[ind];
        if (ind < 0)
            return 0;

        // If dp[ind] already has a value, return it
        if (dp[ind] !== -1) {
            return dp[ind];
        }

        // Choosing the current element
        let pick = arr[ind] + this.func(ind - 2, arr, dp);

        // Skipping the current element
        let nonPick = this.func(ind - 1, arr, dp);

        /* Store the result in dp 
        array and return the maximum*/
        dp[ind] = Math.max(pick, nonPick);
        return dp[ind];
    }

    // Function to find the maximum money robber can rob
    houseRobber(money) {
        let n = money.length;
        if (n === 0)
            return 0;
        if (n === 1)
            return money[0];

        // Exclude last element
        let arr1 = money.slice(0, n - 1);  
        
        // Exclude first element
        let arr2 = money.slice(1);         
        
        // Initialize the dp arrays with -1
        let dp1 = new Array(n).fill(-1);
        let ans1 = this.func(arr1.length - 1, arr1, dp1);

        let dp2 = new Array(n).fill(-1);
        let ans2 = this.func(arr2.length - 1, arr2, dp2);

        // Return the maximum of ans1 and ans2
        return Math.max(ans1, ans2);
    }
}

let arr = [1, 5, 1, 2, 6];

//Create an instance of Solution class
let sol = new Solution();

console.log(sol.houseRobber(arr));


// Complexity Analysis: 
// Time Complexity: O(N) + O(N), where N is the given size of array. The overlapping subproblems will return the answer in constant time O(1). As total subproblems can be at max N. Therefore it will take O(N) and the function is being called twice.

// Space Complexity:O(N) + O(N) + O(N) + O(N) + O(N) + O(N), Two arrays to store the elements seperately are being used. Additionaly, two dp arrays and stack space of O(N) is used for two function calls. Therefore the overall space complexity will be ≈ O(N).



//Tabulation




class Solution {
    /* Function to solve the problem 
    using with memoization*/
    func(nums) {
        let n = nums.length;
        let dp = new Array(n).fill(0);
        
        // Base case
        dp[0] = nums[0];

        // Iterate through the elements of the array
        for (let i = 1; i < n; i++) {
            
            /* Calculate maximum value by either picking
            the current element or not picking it*/
            let pick = nums[i];
            if (i > 1)
                pick += dp[i - 2];
            let nonPick = dp[i - 1];

            // Store the maximum value in dp array
            dp[i] = Math.max(pick, nonPick);
        }

        /* The last element of the dp array
        will contain the maximum sum*/
        return dp[n - 1];
    }

    // Function to find the maximum money robber can rob
    houseRobber(money) {
        let n = money.length;
        if (n === 0)
            return 0;
        if (n === 1)
            return money[0];

        // Exclude last element
        let arr1 = money.slice(0, n - 1);  
        
        // Exclude first element
        let arr2 = money.slice(1);         
        
        let ans1 = this.func(arr1);
        let ans2 = this.func(arr2);

        // Return the maximum of ans1 and ans2
        return Math.max(ans1, ans2);
    }
}

let arr = [1, 5, 1, 2, 6];

//Create an instance of Solution class
let sol = new Solution();

console.log(sol.houseRobber(arr));

// Complexity Analysis: 
// Time Complexity: O(N)+O(N), where N is the given size of array. As each element of the array is processed exactly once in a single pass and the function is being called twice.

// Space Complexity:O(N)+O(N)+O(N)+O(N), As two arrays are used to store elements. O(N)+O(N), an additional dp array is used, which stores results for each element of the array and function is being called twice. So overall time complexity will be O(N).


//Speed Optimaization
https://static.takeuforward.org/premium/Dynamic%20Programming/1D%20DP/Climbing%20stairs/-DTYN8Mt9

class Solution {
    /* Function to solve the problem 
    using with memoization*/
    func(nums) {
        let n = nums.length;
        let prev = nums[0];
        let prev2 = 0;

        for (let i = 1; i < n; i++) {
            // Maximum sum if we pick current element
            let pick = nums[i];

            if (i > 1) {
                // Add the maximum sum two elements ago
                pick += prev2;
            }
            // Maximum sum if we don't pick current element
            let nonPick = 0 + prev;

            // Maximum at the current element
            let cur_i = Math.max(pick, nonPick);

            prev2 = prev;
            prev = cur_i;
        }
        // Return the maximum sum
        return prev;
    }

    // Function to find the maximum money robber can rob
    houseRobber(money) {
        let n = money.length;
        if (n === 0)
            return 0;
        if (n === 1)
            return money[0];

        // Exclude last element
        let arr1 = money.slice(0, n - 1);  
        
        // Exclude first element
        let arr2 = money.slice(1);         
        
        let ans1 = this.func(arr1);
        let ans2 = this.func(arr2);

        // Return the maximum of ans1 and ans2
        return Math.max(ans1, ans2);
    }
}

let arr = [1, 5, 1, 2, 6];

//Create an instance of Solution class
let sol = new Solution();

console.log(sol.houseRobber(arr));



// Complexity Analysis: 
// Time Complexity: O(N)+O(N), where N is the given size of array. As each element of the array is processed exactly once in a single pass and the array is being called twice.

// Space Complexity:O(N)+O(N), as two additional arrays are used to sotre the elements.