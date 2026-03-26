// Next Permutation
// 100
// Medium
// Companies
// A permutation of an array of integers is an arrangement of its members into a sequence or linear order.



// For example, for arr = [1,2,3], the following are all the permutations of arr:

// [1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1].



// The next permutation of an array of integers is the next lexicographically greater permutation of its integers.

// More formally, if all the permutations of the array are sorted in lexicographical order, then the next permutation of that array is the permutation that follows it in the sorted order.



// If such arrangement is not possible (i.e., the array is the last permutation), then rearrange it to the lowest possible order (i.e., sorted in ascending order).



// You must rearrange the numbers in-place and use only constant extra memory.


// Examples:
// Input: nums = [1,2,3]

// Output: [1,3,2]

// Explanation: The next permutation of [1,2,3] is [1,3,2].

// Input: nums = [3,2,1]

// Output: [1,2,3]

// Explanation: [3,2,1] is the last permutation. So we return the first: [1,2,3].

// Input: nums = [1,1,5]

// Output:
// [1, 5, 1]
// [1, 1, 5]
// [5, 1, 1]
// [1, 1, 5]

// Submit
// Constraints:
// 1 <= nums.length <= 100
// 0 <= nums[i] <= 100

class Solution {

    // Function to get the next permutation of given array
    nextPermutation(nums) {
        // Get all the Permutations
        const ans = this.getAllPermutations(nums);

        let index = -1; // Current permutation index

        /* Perform a linear search to get the
        permutation of current permutation */
        for (let i = 0; i < ans.length; i++) {
            if (this.arraysEqual(nums, ans[i])) {
                index = i;
                break;
            }
        }

        // Store the next permutation in-place
        const next = (index === ans.length - 1) ? ans[0] : ans[index + 1];
        for (let i = 0; i < nums.length; i++) {
            nums[i] = next[i];
        }

        return;
    }

    /* Function to generate all permutations of 
    the given array in sorted order */
    getAllPermutations(nums) {
        const ans = []; // To store the permutation

        // Recursive Helper function call 
        this.helperFunc(0, nums, ans);

        ans.sort((a, b) => {
            for (let i = 0; i < a.length; i++) {
                if (a[i] !== b[i]) return a[i] - b[i];
            }
            return 0;
        });

        return ans; // Return the result
    }

    // Helper function to get all the permutations of the given array
    helperFunc(ind, nums, ans) {

        // Base case
        if (ind === nums.length) {
            // Add the permutation to the answer
            ans.push([...nums]);
            return;
        }

        // Traverse the array
        for (let i = ind; i < nums.length; i++) {
            [nums[ind], nums[i]] = [nums[i], nums[ind]]; // Swap-In

            // Recursively call the helper function
            this.helperFunc(ind + 1, nums, ans);

            [nums[ind], nums[i]] = [nums[i], nums[ind]]; // Swap-Out
        }

        return;
    }

    // Function to match two arrays
    arraysEqual(a, b) {
        return a.length === b.length && a.every((val, i) => val === b[i]);
    }
}

// Main Function
const nums = [1, 2, 3];

/* Creating an instance of 
Solution class */
const sol = new Solution();

// Output
process.stdout.write("Given array: ");
nums.forEach(x => process.stdout.write(x + " "));

// Function call to get the next permutation of given array
sol.nextPermutation(nums);

// Output
process.stdout.write("\nNext Permutation: ");
nums.forEach(x => process.stdout.write(x + " "));

// Approach

// Generate all permutations of the given array using backtracking.
// Store each permutation in a result list after exploring all positions by swapping elements recursively.
// Sort the list of all permutations in lexicographical order.
// Find the current permutation's index using linear search.
// If the current permutation is the last in order, return the first permutation.
// Otherwise, return the next permutation from the sorted list.

// Complexity Analysis
// Time Complexity: O(N × N!), where N is the size of the input array.
// Generating all permutations involves exploring N! arrangements, and each permutation requires O(N) time to construct, resulting in O(N × N!). Although sorting the permutations and performing a linear search add to the total time, the dominant factor remains O(N × N!) due to the exponential nature of permutation generation.

// Space Complexity: O(N × N!)
// Recursion stack takes up to O(N) space, and storing all permutations requires O(N × N!) space.

