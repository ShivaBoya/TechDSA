// Maximum XOR of two numbers in an array
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer array nums, return the maximum result of nums[i] XOR nums[j], where 0 <= i <= j < n.


// Examples:
// Input : nums = [3, 9, 10, 5, 1]

// Output : 15

// Explanation : The maximum XOR value is 10 XOR 5 => 15.

// Input : nums = [26, 49, 30, 15, 69]

// Output : 116

// Explanation : The maximum XOR value is 69 XOR 49 => 116.

// Input : nums = [1, 2, 3, 4, 5, 6]

// Output:
// 4
// 5
// 6
// 7

// Submit
// Constraints:
// 1 <= nums.length <= 105
// 0 <= nums[i] <= 231 - 1

// Similar Problems

// Hint 1
// "Insert all numbers into a binary Trie: Each number is represented as a 32-bit binary string. Each Trie node represents a bit (0 or 1), storing paths for efficient lookups."

// Hint 2
// "While checking each number, traverse the Trie to find the best complement that maximizes the XOR value. The best complement for a bit is its opposite (i.e., 0 prefers 1 and vice versa)."

https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/1.png-2lb2A4GH
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/2.png--ROmvWrK
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/3.png-Dn9FI5b-
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/4.png-pi3-RsRm
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/5.png-GBTvzwRZ
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/6.png-Eq4zzT-h
https://static.takeuforward.org/premium/Tries/Problems/Maximum%20XOR%20of%20two%20numbers%20in%20an%20array/7.png-9ceco6q1



class Node {
    constructor() {
        this.links = [null, null];
    }

    /*To check if a specific 
    bit key is present in 
    the child nodes*/
    containsKey(bit) {
        return this.links[bit] !== null;
    }

   /* To get the child 
   node corresponding 
   to a specific bit*/
    get(bit) {
        return this.links[bit];
    }

    /*To set a child node 
    at a specific index 
    in the links array*/
    put(bit, node) {
        this.links[bit] = node;
    }
}

// Trie class
class Trie {
    constructor() {
        this.root = new Node();
    }

    // To insert number in Trie
    insert(num) {
        // Start from the root
        let node = this.root;
        // Iterate each bit
        for (let i = 31; i >= 0; i--) {
            // Extract i-th bit
            const bit = (num >> i) & 1;
            /* If the current node doesn't 
           have a child node with the 
           current bit */
            if (!node.containsKey(bit)) {
                node.put(bit, new Node());
            }
            node = node.get(bit);
        }
    }

    // Method to find the maximum XOR 
    getMax(num) {
        // Start from root
        let node = this.root;
        // Initialize maximum XOR value
        let maxNum = 0;
        // Iterate each bit
        for (let i = 31; i >= 0; i--) {
            // Extract the i-th bit 
            const bit = (num >> i) & 1;
            /*If the complement of the current bit 
            exists in the Trie update the maximum 
            XOR value with the current bit
            move to the child node corresponding to 
            the complement of the current bit
            Else move to the child node 
            corresponding to the current bit */
            if (node.containsKey(1 - bit)) {
                maxNum |= (1 << i);
                node = node.get(1 - bit);
            } else {
                node = node.get(bit);
            }
        }
        // Return maximum XOR
        return maxNum;
    }
}

// Solution class
class Solution {
    findMaximumXOR(nums) {
        // Create Trie
        const trie = new Trie();
        // Insert number
        for (const num of nums) {
            trie.insert(num);
        }

        // Maximum XOR value
        let maxi = 0;

        // Iterate each number
        for (const num of nums) {
            // Update the maximum XOR
            maxi = Math.max(maxi, trie.getMax(num));
        }

        // Return maximum XOR value
        return maxi;
    }
}

// Main function
const solution = new Solution();

// Test case
const nums = [3, 10, 5, 25, 2, 8];

// Print the input array
console.log("Input:", nums.join(" "));

// Find and print the maximum XOR value
const result = solution.findMaximumXOR(nums);
console.log("Maximum XOR value:", result);



// Complexity Analysis
// Time Complexity: O(32N + 32M) where N is the length of the input array.
// Insertion Phase (O(32N)): For each number in the input array, we need to insert its 32-bit binary representation into the Trie. Since there are N numbers, and each number has 32 bits, the time complexity for insertion is 32N.
// Query Phase (O(32M)): For each number in the input array, we query the Trie to find the maximum XOR value. Again, for each of the M numbers, we need to traverse 32 bits. Hence, the time complexity for the querying phase is 32M.

// Space Complexity: O(32N) where N is the length of the input array. This code has a linear space complexity with respect to the size of the input array and each number takes up space proportional to 32 which is the size in Binary Representation.

