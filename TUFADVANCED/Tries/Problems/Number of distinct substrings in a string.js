// Number of distinct substrings in a string
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a string s, determine the number of distinct substrings (including the empty substring) of the given string.



// A string B is a substring of a string A if B can be obtained by deleting several characters (possibly none) from the start of A and several characters (possibly none) from the end of A. Two strings X and Y are considered different if there is at least one index i such that the character of X at index i is different from the character of Y at index i (X[i] != Y[i]).


// Examples:
// Input : s = "aba"

// Output : 6

// Explanation : The distinct substrings are "a", "ab", "ba", "b", "aba", "".

// Input : s = "abc"

// Output : 7

// Explanation : The distinct substrings are "a", "ab", "abc", "b", "bc", "c", "".

// Input : s = "aaabc"

// Output:
// 10
// 12
// 13
// 15

// Submit
// Constraints:
// 1 <= s.length <= 103
// s consist of only lowercase English letters.

// Hint 1
// A Trie-based approach can be used by inserting all suffixes of s into a Trie and counting the total number of distinct substrings contributed by each suffix. However, this approach may be memory-intensive for long strings.

// Hint 2
// "A more optimized approach is the Suffix Array + LCP (Longest Common Prefix) method: Construct a Suffix Array to sort all suffixes of s in lexicographical order. Compute the LCP array, which stores the longest common prefix between adjacent suffixes. The total number of distinct substrings is given by the sum of lengths of suffixes minus the LCP contributions."




//Brute
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/1.png-3HJMAVKJ
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/2.png-oUu_nDTC
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/3.png-WiKwQOLS
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/4.png-GWptwobW
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/5.png-dJakvkww
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/6.png-_j1gFczH


class Solution {
    // To Calculate Distinct Substrings
    countDistinctSubstring(s) {
        let substrings = new Set();
        
        // Iterate through each character of the string
        for (let i = 0; i < s.length; ++i) {
            let substring = "";
            /* Construct all possible substrings 
            starting from the current character */
            for (let j = i; j < s.length; ++j) {
                substring += s[j];
                substrings.add(substring);
            }
        }
        
        // Include empty substring
        substrings.add("");
        
        // Return number of distinct substrings
        return substrings.size;
    }
}

// Test the solution
const solution = new Solution();
const input = "abc";
console.log("Number of distinct substrings:", solution.countDistinctSubstring(input));


// Complexity Analysis
// Time Complexity: O(N2 X log M) where N is the size of the string and M is the number of elements in the set. Constructing all possible substrings involves O(N2) operations. Each substring insertion into the set takes O(log M) time due to the balanced tree structure of the set, ensuring uniqueness.

// Space Complexity: O(N3), where N is the length of the string. This complexity arises because there can be up to O(N2) distinct substrings, and each substring can be up to N characters long. Storing all these substrings requires O(N2) substrings times O(N) length, resulting in O(N3) space.






//Optimall
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/1.png-AhIcEh5s
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/2.png-G-tLHcaQ
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/3.png-XhEb_yE_
https://static.takeuforward.org/premium/Tries/Problems/Number%20of%20distinct%20substrings%20in%20a%20string/4.png-gWF4IHdd




class Node {
    constructor() {
        this.links = new Array(26).fill(null);
    }

    containsKey(ch) {
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] !== null;
    }

    put(ch, node) {
        this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] = node;
    }

    get(ch) {
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
}

class Solution {
    // Count number of distinct substrings in string
    countDistinctSubstring(s) {
        let c = 0;
        // Root node of the trie
        let root = new Node();

        // Iterate all starting positions of substrings
        for (let i = 0; i < s.length; i++) {
            let node = root;

            // Iterate through characters
            for (let j = i; j < s.length; j++) {
                /*If the current character is not 
                a child of the current node, 
                insert it as a new child node*/
                if (!node.containsKey(s[j])) {
                    c++;
                    // Insert new child node for character s[j]
                    node.put(s[j], new Node());
                }
                // Move to the child node
                node = node.get(s[j]);
            }
        }

        // Clean up the allocated memory
        this.deleteTrie(root);
        /*Return the total 
        count of distinct 
        substrings including 
        the empty string*/
        return c + 1;
    }

    // Freeing up memory
    deleteTrie(node) {
        for (let i = 0; i < 26; i++) {
            if (node.links[i] !== null) {
                this.deleteTrie(node.links[i]);
            }
        }
    }
}

// Main function
const solution = new Solution();

// Test case 1
const s1 = "aabbaba";
console.log("Input:", s1);
console.log("Number of distinct substrings:", solution.countDistinctSubstring(s1));

// Test case 2
const s2 = "abcdefg";
console.log("Input:", s2);
console.log("Number of distinct substrings:", solution.countDistinctSubstring(s2));



// Complexity Analysis
// Time Complexity: O(N^2) where N is the size of the string.This complexity arises because, for each starting position in the string, we iterate through the remaining characters to form substrings. The nested loops result in a quadratic number of operations.

// Space Complexity: O(N^2) where N is the size of the string. The space complexity is due to storing all distinct substrings in the trie. In the worst case, the number of distinct substrings can be quadratic relative to the size of the string, leading to O(N^2) space usage.