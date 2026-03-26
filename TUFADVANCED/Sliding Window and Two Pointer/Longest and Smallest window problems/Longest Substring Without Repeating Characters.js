// Longest Substring Without Repeating Characters
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a string, S. Find the length of the longest substring without repeating characters.


// Examples:
// Input : S = "abcddabac"

// Output : 4

// Explanation : The answer is "abcd" , with a length of 4.

// Input : S = "aaabbbccc"

// Output : 2

// Explanation : The answers are "ab" , "bc". Both have maximum length 2.

// Input : S = "aaaa"

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= S.length <= 5*104
// S contains only English lowercase letters.

// Similar Problems

// Hint 1
// Use a hash map (or set) to store the characters currently in the window. For each character, If it's not in the hash map, add it to the window and update the maximum length. If it's already in the hash map, move the left pointer forward until the duplicate is removed.

// Hint 2
// After processing each character, compute the length of the current window as right−left+1. Keep track of the maximum length encountered during the traversal.





//Brute


class Solution {
    longestNonRepeatingSubstring(s) {
        // Length of the input string
        let n = s.length;
        
        // Variable to store max length
        let maxLen = 0;
        
        /* Iterate through all possible 
           starting points of the substring */
        for (let i = 0; i < n; i++) {
            
            /* Hash to track characters in 
               the current substring window */
            // Assuming extended ASCII characters
            let hash = new Array(256).fill(0);
            
            for (let j = i; j < n; j++) {
                
                /* If s[j] is already in the
                   current substring window */
                if (hash[s.charCodeAt(j)] === 1) break;
                
                /* Update the hash to mark s[j]
                   as present in the current window */
                hash[s.charCodeAt(j)] = 1;
                
                /* Calculate the length of
                   the current substring */
                let len = j - i + 1;
                
                /* Update maxLen if the current
                   substring length is greater */
                maxLen = Math.max(maxLen, len);
            }
        }
        
        // Return the maximum length
        return maxLen;
    }
}

let input = "cadbzabcd";

//Create an instance of Solution class
let sol = new Solution();

let len = sol.longestNonRepeatingSubstring(input);

// Print the result
console.log("Length of longest substring without repeating characters: " + len);



// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the array. Iterating the array twice using two for loops.

// Space Complexity: O(256) . Hash array to store all the characters.


//Optimal

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20Without%20Repeating%20Characters/1.png-E82VmxQp
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20Without%20Repeating%20Characters/2.png-1iB3niZq
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20Without%20Repeating%20Characters/3.png-eizKK3J-
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20Without%20Repeating%20Characters/4.png-HH_WVED2
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20Without%20Repeating%20Characters/5.png-ktdyMbRP
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20Without%20Repeating%20Characters/6.png-p4ludZmQ


class Solution {
    /* Function to find the longest substring
       without repeating characters */
    longestNonRepeatingSubstring(s) {
        let n = s.length;
        
        // Assuming all ASCII characters
        let HashLen = 256; 
        
        /* Hash table to store last
           occurrence of each character */
        let hash = new Array(HashLen).fill(-1);
        
        /* Initialize hash table with
           -1 (indicating no occurrence) */
        for (let i = 0; i < HashLen; ++i) {
            hash[i] = -1;
        }

        let l = 0, r = 0, maxLen = 0;
        while (r < n) {
            /* If current character s[r] 
               is already in the substring */
            if (hash[s.charCodeAt(r)] != -1) {
                /* Move left pointer to the right
                   of the last occurrence of s[r] */
                l = Math.max(hash[s.charCodeAt(r)] + 1, l);
            }
            
            // Calculate the current substring length
            let len = r - l + 1;
            
            // Update maximum length found so far
            maxLen = Math.max(len, maxLen);
            
            /* Store the index of the current
               character in the hash table */
            hash[s.charCodeAt(r)] = r;
            
            // Move right pointer to next position
            r++;
        }
       
        // Return the maximum length found
        return maxLen;
    }
}

// Main function
let s = "cadbzabcd";
let sol = new Solution();
let result = sol.longestNonRepeatingSubstring(s);

// Output the maximum length
console.log("The maximum length is:");
console.log(result);


// Complexity Analysis: 
// Time Complexity:O(N), where N is the size of the array. As the array runs for N times.

// Space Complexity: O(256) . Hash array to store all the characters.

