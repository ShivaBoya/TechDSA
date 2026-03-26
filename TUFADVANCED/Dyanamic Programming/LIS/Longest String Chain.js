// Longest String Chain
// 100
// Medium
// Hint
// IFQ
// Given an array of strings words[], the task is to return the longest string chain. A string chain is defined as a sequence of words where:



// Each word (except the first) can be formed by inserting exactly one character into the previous word.

// The first word of the chain can be any word from the words[] array.

// The task is to determine the length of the longest chain.


// Examples:
// Input: words = ["a", "ab", "abc", "abcd", "abcde"]

// Output: 5

// Explanation: The longest chain is ["a", "ab", "abc", "abcd", "abcde"].

// Each word in the chain is formed by adding exactly one character to the previous word.

// Input: words = ["dog", "dogs", "dots", "dot", "d", "do"]

// Output: 4

// Explanation: The longest chain is ["d", "do", "dot", "dots"].

// Each word is formed by inserting one character into the previous word.

// Input: words = ["a", "aa", "aaa", "aaaa", "b", "bb", "bbb"]

// Output:
// 2
// 4
// 5
// 3

// Submit
// Constraints:
// 1 <= words.length <= 1000
// 1 <= words[i].length <= 20
// words[i] only consists of lowercase English letters.

// Hint 1
// A Dynamic Programming (DP) approach efficiently solves this problem by Sorting words[] by length ensures that every word comes after all potential predecessors.

// Hint 2
// "Using a DP array (dp[word]) to store the longest chain ending at each word. Iterating through each word and checking all possible predecessors by removing one character at a time."



class Solution {
    // Function to return the length of the longest string chain possible
    longestStringChain(words) {
        const n = words.length; // Size of the array 
        words.sort((a, b) => a.length - b.length);
        const dp = new Array(n).fill(1); // DP array

        // To store the length of longest string chain
        let maxLen = 0;

        // Computing the DP array 
        for(let i = 0; i < n; i++) {

            // For each previous index
            for(let j = 0; j < i; j++) {
                
                /* If the element at index i can be 
                included in the chain ending at index j */
                if(this.checkPossible(words[i], words[j]) && dp[i] < dp[j] + 1) {
                    dp[i] = dp[j] + 1; // Update the DP value
                }
            }

            // If a longer chain is found, update the values
            if(dp[i] > maxLen) maxLen = dp[i];
        }
        
        return maxLen;
    }
    
    // Function to check if the string can be added to the chain
    checkPossible(s, t) {
        //  Base case
        if(s.length !== t.length + 1) return false;
        
        let i = 0, j = 0; // Pointers
        
        // Traverse until the first string is exhausted
        while(i < s.length) {
            
            // Move both pointers if characters matches
            if(j < t.length && s[i] === t[j]) {
                i++; j++;
            }
            // Otherwise 
            else {
                i++;
            }
        }
        
        // Return true if both the string gets exhausted
        if(i === s.length && j === t.length) return true;
        return false; // Return false otherwise
    }
}

// Example usage
const words = ["a", "ab", "abc", "abcd", "abcde"];

// Creating an object of Solution class
const sol = new Solution();
const lengthOfLongestStringChain = sol.longestStrChain(words);

console.log("The length of the Longest String Chain is:", lengthOfLongestStringChain);



// Complexity Analysis
// Time Complexity: O(N2 × L), where N and L represents the number of words and the maximum length of any word respectively.
// Sorting the words based on length takes O(NlogN) time. Computing the DP table takes O(N2) time. The checkPossible function compares both strings character by character, with a complexity proportional to the length of the longer string, which is at most O(L).

// Space Complexity: O(N), due to the DP array used.

