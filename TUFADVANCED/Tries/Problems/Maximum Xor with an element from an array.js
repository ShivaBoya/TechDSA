// Maximum Xor with an element from an array
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array nums consisting of non-negative integers and a queries array, where queries[i] = [xi, mi].



// The answer to the ith query is the maximum bitwise XOR value of xi and any element of nums that does not exceed mi. In other words, the answer is max(nums[j] XOR xi) for all j such that nums[j] <= mi. If all elements in nums are larger than mi, then the answer is -1.



// Return an integer array answer where answer.length == queries.length and answer[i] is the answer to the ith query.


// Examples:
// Input : nums = [4, 9, 2, 5, 0, 1] , queries = [ [3, 0], [3, 10], [7, 5], [7,9] ]



// Output : [3, 10, 7, 14]



// Explanation : 1st query : x = 3, m = 0. There are only one numbers less than equal to m i.e 0. 0 XOR 3 = 3. The answer is 3.

// 2nd query : x = 3, m = 10. The maximum XOR is 3 XOR 9 = 10.

// 3rd query : x = 7, m = 5. The maximum XOR is 7 XOR 0 = 7.

// 4th query : x = 7, m = 9. The maximum XOR is 7 XOR 9 = 14.

// Input : nums = [0, 1, 2, 3, 4] , queries = [ [3, 1], [1, 3], [5, 6] ]



// Output : [3, 3, 7]



// Explanation : 1st query : x = 3, m = 1. There are only two numbers less than equal to m i.e 0 , 1. 0 XOR 3 = 3, 1 XOR 3 = 2. The larger value is 3.

// 2nd query : x = 1, m = 3. The maximum XOR is 1 XOR 2 = 3

// 3rd query : x = 5, m = 6. The maximum XOR is 5 XOR 2 = 7.

// Input : nums = [5, 2, 4, 6, 6, 3] , queries = [ [12, 4], [8, 1], [6, 3] ]

// Output:
// [15, -1, 5]
// [10, -1, 4]
// [10, 4, -1]
// [12, -1, 1]

// Submit
// Constraints:
// 1 <= nums.length , queries.length <= 105
// queries[i].length == 2
// 0 <= nums[i] , xi , mi <= 109

// Similar Problems

// Hint 1
// "Sort nums to enable efficient constraint handling (≤ mi). Use a Trie to store valid numbers dynamically while processing queries in increasing order of mi."

// Hint 2
// "For each query [xi, mi], find the best possible XOR using the Trie. Traverse the Trie to maximize the XOR value bit-by-bit, preferring the opposite bits."


https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/1.png-shMOMO-s
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/2.png-XAwynj-3
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/3.png-nkc_ABIC
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/4.png-5I6R_fxM
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/5.png-7Qao6Ci6
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/6.png-v4V4DM8n
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/7.png-uYZ0FAU7
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20Xor%20with%20an%20element%20from%20an%20array/8.png-gkrusz-q


// Node Structure for Trie
class Node {
    constructor() {
        this.links = [null, null];
    }

    containsKey(ind) {
        return this.links[ind] !== null;
    }

    get(ind) {
        return this.links[ind];
    }

    put(ind, node) {
        this.links[ind] = node;
    }
}

// Definition for Trie data structure
class Trie {
    constructor() {
        // Initialize root node
        this.root = new Node();
    }

    // Function to insert a number into the trie
    insert(num) {
        // Start traversal
        let node = this.root;

        /* Traverse each bit of the number 
           from the most significant bit to the 
           least significant bit */
        for (let i = 31; i >= 0; i--) {
            const bit = (num >> i) & 1;

            /* If the current node doesn't have 
               a child node at the current bit, 
               create one */
            if (!node.containsKey(bit)) {
                node.put(bit, new Node());
            }

            /* Move to the child node
               corresponding to the 
               current bit */
            node = node.get(bit);
        }
    }

    // Function to find maximum XOR
    findMax(num) {
        let node = this.root;
        let maxNum = 0;

        /* Traverse each bit of the number from 
           the most significant bit to the least 
           significant bit extract the i-th 
           bit of the number.
           If there exists a different bit 
           in the trie at the current 
           position, choose it to maximize XOR */
        for (let i = 31; i >= 0; i--) {
            const bit = (num >> i) & 1;

            if (node.containsKey(1 - bit)) {
                maxNum = maxNum | (1 << i);
                node = node.get(1 - bit);
            } else {
                node = node.get(bit);
            }
        }

        // Return maximum XOR value
        return maxNum;
    }
}

// Solution class to handle queries
class Solution {
    // Function to handle the maximize XOR queries
    maximizeXor(nums, queries) {
        // Initialize array to store results of queries
        const ans = new Array(queries.length).fill(0);

        // Array to store offline queries
        const offlineQueries = [];

        // Sort the array of numbers
        nums.sort((a, b) => a - b);

        // Convert queries to offline queries and store them in an array
        queries.forEach((query, index) => {
            offlineQueries.push([query[1], query[0], index]);
        });

        // Sort queries based on their end points
        offlineQueries.sort((a, b) => a[0] - b[0]);

        let i = 0;
        const trie = new Trie();

        // Process each query
        offlineQueries.forEach(query => {
            // Insert numbers 
            while (i < nums.length && nums[i] <= query[0]) {
                trie.insert(nums[i]);
                i++;
            }

            /* If there are numbers inserted into the trie, 
               find the maximum XOR value for the query range */
            if (i !== 0) {
                ans[query[2]] = trie.findMax(query[1]);
            } else {
                ans[query[2]] = -1;
            }
        });

        // Return results
        return ans;
    }
}

// Main function to test the Solution class
const main = () => {
    // Create instance of Solution class
    const sol = new Solution();

    // Input array of numbers
    const nums = [0, 1, 2, 3, 4];

    // Queries in the form of [x, m]
    const queries = [[3, 1], [1, 3], [5, 6]];

    // Get the results of the maximize XOR queries
    const result = sol.maximizeXor(nums, queries);

    // Output the results
    console.log("Result of Max XOR Queries:");
    result.forEach((res, i) => {
        console.log(`Query ${i + 1}: ${res}`);
    });
};

// Call the main function
main();




// Complexity Analysis
// Time Complexity: O(32N + Q(logQ) + 32Q) where N is the size of the input array and Q is the number of queries. The time complexity includes inserting N numbers into the Trie, each taking O(32) operations due to the 32-bit integer representation, resulting in O(32N). Sorting the Q queries takes O(Q(logQ)) time. Processing each query involves traversing the 32-bit Trie, resulting in O(32Q).

// Space Complexity: O(32N + Q) where N is the size of the input array and Q is the number of queries. The space complexity accounts for storing N numbers in the Trie (32N) and the storage needed for the Q queries.