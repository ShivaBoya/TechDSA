// Longest word with all prefixes
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a string array nums of length n. A string is called a complete string if every prefix of this string is also present in the array nums. Find the longest complete string in the array nums.

// If there are multiple strings with the same length, return the lexicographically smallest one and if no string exists, return "None" (without quotes).


// Examples:
// Input : nums = [ "n", "ni", "nin", "ninj" , "ninja" , "nil" ]

// Output : ninja

// Explanation : The word "ninja" is the longest word which has all its prefixes present in the array.

// Input : nums = [ "ninja" , "night" , "nil" ]

// Output : None

// Explanation : There is no string that has all its prefix present in array. So we return None.

// Input : nums = [ "cat" , "car" , "cow", "c", "ca", "t", "r", "w" ]

// Output:
// cat
// car
// cow
// c

// Submit
// Constraints:
// 1 <= n <= 105
// 1 <= nums[i].length <= 104
// nums[i] consist only of lowercase English characters

// Hint 1
// Insert all words into a Trie and mark words that exist in the array. For each word in nums, check if all its prefixes exist in the Trie.

// Hint 2
// Sort the array lexicographically, so when two words have the same length, the smallest one is chosen. Iterate through the sorted list and keep track of the longest valid complete string.
//Dry run

https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/1.png-okyuR-o0
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/2.png-_ghSrgJK
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/3.png-cNpdqfvj
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/4.png-ul8KHgwz
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/5.png-S2jmElxf


https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/1.png-AW0aKqfq
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/2.png-OLtpIafL
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/3.png-NYA_SU7B
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/4.png-VeQmu835
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/5.png-SF4GbsZH
https://static.takeuforward.org/premium/Tries/Problems/Longest%20word%20with%20all%20prefixes/6.png-DtVNki00





class Node {
    constructor() {
        // To store references to child nodes
        this.links = Array(26).fill(null);
        // Flag to indicate end of a word
        this.flag = false;
    }

    // Checks if the current character link exists
    containsKey(ch) {
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] !== null;
    }

    // Returns the next node corresponding to the character
    get(ch) {
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)];
    }

    // Creates a link to the next node for the current character
    put(ch, node) {
        this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] = node;
    }

    // Marks the end of a word
    setEnd() {
        this.flag = true;
    }

    // Checks if the current node is the end of a word
    isEnd() {
        return this.flag;
    }
}

class Trie {
    constructor() {
        // Root node of the Trie
        this.root = new Node();
    }

    // Inserts a word into the Trie
    insert(word) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            if (!node.containsKey(word[i])) {
                node.put(word[i], new Node());
            }
            node = node.get(word[i]);
        }
        // Marks the end of the inserted word
        node.setEnd();
    }

    // Checks if all prefixes of the given word exist in the Trie
    checkIfAllPrefixExists(word) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            if (node.containsKey(word[i])) {
                node = node.get(word[i]);
                if (!node.isEnd()) {
                    return false;  // Prefix is incomplete, return false
                }
            } else {
                return false;  // Return false if a character link is missing
            }
        }
        return true;  // All prefixes exist
    }
}

class Solution {
    completeString(nums) {
        const obj = new Trie();  // Create a new Trie

        // Insert all words into the Trie
        for (let i = 0; i < nums.length; i++) {
            obj.insert(nums[i]);
        }

        let longest = "";  // Stores the longest valid word

        // Check each word to find the longest one where all prefixes exist
        for (let i = 0; i < nums.length; i++) {
            if (obj.checkIfAllPrefixExists(nums[i])) {
                if (nums[i].length > longest.length) {
                    longest = nums[i];
                } else if (nums[i].length === longest.length && nums[i] < longest) {
                    longest = nums[i];  // Lexicographically smaller word
                }
            }
        }

        return longest === "" ? "None" : longest;
    }
}

// Example usage
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let input = [];
rl.on('line', function (line) {
    input.push(line);
}).on('close', function () {
    let t = parseInt(input[0]);
    let idx = 1;
    
    for (let i = 0; i < t; i++) {
        console.log(input[idx++]);  // Test case identifier
        let n = parseInt(input[idx++]);
        let nums = [];
        for (let j = 0; j < n; j++) {
            nums.push(input[idx++]);
        }
        
        let sol = new Solution();
        console.log(sol.completeString(nums));
    }
});



// Complexity Analysis
// Time Complexity: O(N*M), where N is the number of words given and M is the average length of a word.
// Each word is inserted into the Trie, and each insertion involves traversing the length of the word and potentially adding new nodes to the Trie taking O(N*M) time.
// For each word, the code checks if every prefix of the word exists in the Trie as a complete word. This involves traversing each character in the word and checking if it leads to a node marked as an end of a valid prefix (or word) which again will take O(N*M) time.

// Space Complexity: O(N)
// Each node in the Trie contains an array of pointers to child nodes, typically 26 pointers for lowercase English letters.
// The number of nodes created will be proportional to the number of characters in all unique words, resulting in a space complexity of O(N).