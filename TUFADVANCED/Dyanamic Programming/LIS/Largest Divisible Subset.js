// Largest Divisible Subset
// 100
// Medium
// Hint
// IFQ
// Given an array nums of positive integers, the task is to find the largest subset such that every pair (a, b) of elements in the subset satisfies a % b == 0 or b % a == 0. Return the subset in sorted order. If there are multiple solutions, return any one of them.



// Note: As there can be multiple correct answers, the compiler returns 1 if the answer is valid, else 0.


// Examples:
// Input: nums = [3, 5, 10, 20]

// Output: [5, 10, 20]

// Explanation: The subset [5, 10, 20] satisfies the divisibility condition: 10 % 5 == 0 and 20 % 10 == 0.

// Input: nums = [16, 8, 2, 4, 32]

// Output: [2, 4, 8, 16, 32]

// Explanation: The entire array forms a divisible subset since 32 % 16 == 0, 16 % 8 == 0, and so on.

// Input: nums = [7, 14, 28, 3]

// Output:
// [7, 14]
// [7, 14, 28]
// [14, 28]
// [3, 7, 14, 28]

// Submit
// Constraints:
// 1 <= nums.length <= 103
// 1 <= nums[i] <= 106

// Hint 1
// A Dynamic Programming (DP) approach efficiently solves this problem by Sorting nums in ascending order ensures that if nums[j] divides nums[i], then nums[i] is always greater than nums[j].

// Hint 2
// "Using DP (dp[i]) to track the size of the largest divisible subset ending at index i. Maintaining a parent[] array to reconstruct the subset efficiently."





/*It is pseudocode  and it is not tied to 
any specific programming  language*/

/* Function to return the length of LIS starting from 
index i with the element prev_ind element refers to
the previously selected element in the subsequence*/
func(int i, int prev_ind, int arr[]) {
    
    // Not Take case
    int notTake = func(i+1, prev_ind, arr);
    
    // Take case
    int take = 0;
    
    // If no element is chosen till now
    if(prev_ind == -1)
        take = func(i+1, i, arr) + 1;
    
    /* Else the current element can be 
    taken if it is strictly increasing */
    else if(arr[i] > arr[prev_ind])
        take = func(i+1, i, arr) + 1;
    
    // Return the maximum length obtained from both cases
    return max(take, notTake);
}


// Base cases:
// When the function call reaches the last index, the base case will be called and there will be two cases:
// Take case: If the last index element is greater than the prev_ind element in the subsequnce or if the last index element is the first element in the subsequence, it can be taken in the subsequence and 1 can be returned.
// Not Take case: Otherwise, the last index element can not be considered and 0 can be returned.
// Solution (Recursive):
// Note that submitting the following solution will result in Time Limit Exceeded.



class Solution {
    func(i, prevInd, arr) {
        // base case
        if (i === arr.length - 1) {
            if (prevInd === -1 || arr[prevInd] < arr[i]) return 1;
            return 0;
        }
        
        // Not Take case
        let notTake = this.func(i + 1, prevInd, arr);
        
        let take = 0; // Take case
        
        // If no element is chosen till now
        if (prevInd === -1)
            take = this.func(i + 1, i, arr) + 1;
        
        /* Else the current element can be 
        taken if it is strictly increasing */
        else if (arr[i] > arr[prevInd])
            take = this.func(i + 1, i, arr) + 1;
        
        // Return the maximum length obtained from both cases
        return Math.max(take, notTake);
    }
    
    LIS(nums) {
        return this.func(0, -1, nums);
    }
}

const nums = [10, 9, 2, 5, 3, 7, 101, 18];

// Creating an object of Solution class
const sol = new Solution();
const lengthOfLIS = sol.LIS(nums);

console.log("The length of the LIS for the given array is:", lengthOfLIS);

// Complexity Analysis:
// Time Complexity: O(2N), where N represents the number of elements in the given array
// In each function call, two recursive calls are made (take and not take) resulting in an exponential time complexity.

// Space Complexity: O(N), because of the recursion stack space.













// Memoization
// If you draw the recursion tree, you will see that there are overlapping subproblems. Hence the DP approache can be applied to the recursive solution to optimise it.

// Steps to convert the recursive solution to the Memoization solution:
// Declare a dp array of size [n][n]: There are two states of dp which are:
// ind: which can go from 0 to n-1, requiring a total of n indices.
// prev_ind: which can go from -1 to n-2, requiring a total of (n-2 -(-1) +1) or n states.
// Important:
// Note that there is no index as -1, hence, to store the state (prev_ind = -1), it is required to do a co-ordinate shift. We can map the -1 index to 0, 0 index to 1, and so on....

// Hence, a 2D dp array is needed where dp[ind][prev_ind+1] stores the result of the function call func(ind, prev_ind). The dp array stores the calculations of subproblems hence it is initialized with -1, to indicate that no subproblem has been solved yet.
// While encountering an overlapping subproblem: When we come across a subproblem, for which the dp array has value other than -1, it means we have found a subproblem which has been solved before hence it is an overlapping subproblem. No need to calculate it's value again just retrieve the value from dp array and return it.
// Store the value of subproblem: Whenever, a subproblem is enocountered and it is not solved yet (the value at this index will be -1 in the dp array), store the calculated value of subproblem in the array before returning the function call.
// Note
// Note that submitting the following code will throw a runtime error because of the tight constraints set for the problem. N can go upto 105 and declaring a 2D dp of size N*N will require 1010 space causing Memory Limit Exceeded resulting in runtime error.
// Solution:




class Solution {
    /* Function to return the length of LIS starting from 
    index i with the element prev_ind element refers to
    the previously selected element in the subsequence */
    func(i, prevInd, arr, dp) {
        // base case
        if (i === arr.length - 1) {
            if (prevInd === -1 || arr[prevInd] < arr[i]) return 1;
            return 0;
        }
        
        // If subproblem is already calculated
        if (dp[i][prevInd + 1] !== -1) return dp[i][prevInd + 1];
        
        // Not Take case
        let notTake = this.func(i + 1, prevInd, arr, dp);
        
        let take = 0; // Take case
        
        // If no element is chosen till now
        if (prevInd === -1)
            take = this.func(i + 1, i, arr, dp) + 1;
        
        /* Else the current element can be 
        taken if it is strictly increasing */
        else if (arr[i] > arr[prevInd])
            take = this.func(i + 1, i, arr, dp) + 1;
        
        // Return the maximum length obtained from both cases
        dp[i][prevInd + 1] = Math.max(take, notTake);
        return dp[i][prevInd + 1];
    }
    
    /* Function to find the longest increasing 
    subsequence in the given array */
    LIS(nums) {
        const n = nums.length;
        
        // DP array
        const dp = Array.from({ length: n }, () => Array(n + 1).fill(-1));
        
        return this.func(0, -1, nums, dp);
    }
}

// Main
const nums = [10, 9, 2, 5, 3, 7, 101, 18];

// Creating an object of Solution class
const sol = new Solution();
const lengthOfLIS = sol.LIS(nums);

console.log(`The length of the LIS for the given array is: ${lengthOfLIS}`);



// Complexity Analysis:
// Time Complexity: O(N2), where N is the size of the array
// Because there will be a total of N*N states for which the function will be called.

// Space Complexity: O(N2), because of the 2D dp array created taking O(N2) space and O(N) recursive stack space.