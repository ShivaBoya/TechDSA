// Longest Repeating Character Replacement
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an integer k and a string s, any character in the string can be selected and changed to any other uppercase English character. This operation can be performed up to k times. After completing these steps, return the length of the longest substring that contains the same letter.


// Examples:
// Input : s = "BAABAABBBAAA" , k = 2

// Output : 6

// Explanation : we can change the B present at index 0 , 3 (0 base indexing) to A.

// The new string is "AAAAAABBBAAA".

// The substring "AAAAAA" is the longest substring having same letter with length 6.

// Input : s = "AABABBA" , k = 1

// Output : 4

// Explanation : The underlined characters are changed in the new string obtained.

// The new string is "AABBBBA". The substring "BBBB" is the answer.

// There are other ways to achieve this answer.

// Input : s = "ABCDEF" k = 1

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= s.length <= 105
// 0 <= k <= s.length
// s contains only English uppercase letters.

// Similar Problems

// Hint 1
// Use a sliding window to find the longest substring where at most k characters are replaced to make all characters in the substring the same.

// Hint 2
// Calculate the number of replacements needed to make all characters in the window the same as window_size−max_freq.





//Brute
class Solution {
    
    /* Function to find the longest substring
    with at most k characters replaced.*/
    characterReplacement(s, k) {
        
        /* Variable to store the maximum
        length of substring found*/
        let maxLen = 0;
        
        /* Variable to track the maximum frequency of 
        any single character in the current window*/
        let maxFreq = 0;

        // Iterate through each starting point of the substring
        for (let i = 0; i < s.length; ++i) {
            
            // Initialize hash array for character frequencies
            let hash = new Array(26).fill(0);

            for (let j = i; j < s.length; ++j) {
                
                /* Update frequency of current
                character in the hash array*/
                hash[s.charCodeAt(j) - 'A'.charCodeAt(0)]++;

                // Update max frequency encountered
                maxFreq = Math.max(maxFreq, hash[s.charCodeAt(j) - 'A'.charCodeAt(0)]);

                // Calculate the number of changes needed to make
                let changes = (j - i + 1) - maxFreq;

                /* If the number of changes is less than or 
                equal to k, the current window is valid*/
                if (changes <= k) {
                    maxLen = Math.max(maxLen, j - i + 1);
                } 
                else break;
            }
        }

        /* Return the maximum length of substring
        with at most k characters replaced*/
        return maxLen;
    }
}

// Example usage:
let s = "AABABBA";
let k = 2;

// Create an instance of Solution class
let sol = new Solution();

let len = sol.characterReplacement(s, k);

// Print the result
console.log(`Maximum length of substring with at most ${k} characters replaced: ${len}`);


// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the array. Iterating the array twice using two for loops.

// Space Complexity: O(26) . Hash array to store the frequencies of the capital letters.







//Better
class Solution {

    /*Function to find the longest substring 
    with at most k characters replaced*/
    characterReplacement(s, k) {
        /* Variable to store the maximum
        length of substring found*/
        let maxLen = 0;
        
        /* Variable to track the maximum frequency
        of any single character in the current window*/
        let maxFreq = 0;
        
        // Pointers to maintain the current window [l, r]
        let l = 0, r = 0;
        
        // Hash array to count frequencies of characters
        let hash = new Array(26).fill(0);

        // Iterate through each starting point of substring
        while (r < s.length) {
            
            /* Update frequency of current
            character in the hash array*/
            hash[s.charCodeAt(r) - 'A'.charCodeAt(0)]++;
            
            // Update max frequency encountered
            maxFreq = Math.max(maxFreq, hash[s.charCodeAt(r) - 'A'.charCodeAt(0)]);
            
            // Check if current window is invalid
            while ((r - l + 1) - maxFreq > k) {
                // Slide the left pointer to make the window valid again
                hash[s.charCodeAt(l) - 'A'.charCodeAt(0)]--;
                
                // Recalculate maxFreq for current window
                maxFreq = 0;
                for (let i = 0; i < 26; ++i) {
                    maxFreq = Math.max(maxFreq, hash[i]);
                }
                
                // Move left pointer forward
                l++;
            }
            
            /* Update maxLen with the length
            of the current valid substring*/
            maxLen = Math.max(maxLen, r - l + 1);
            
            // Move right pointer forward to expand window
            r++;
        }

        /* Return the maximum length of substring
        with at most k characters replaced*/
        return maxLen;
    }
}

let s = "AABABBA";
let k = 2;

// Create an instance of Solution class
let sol = new Solution();

let len = sol.characterReplacement(s, k);

// Print the result
console.log(`Maximum length of substring with at most ${k} characters replaced: ${len}`);


// Complexity Analysis: 
// Time Complexity:O((N+N) * 26), where N is the size of the array. The right pointer runs for N times and the left pointer runs for N times throughout. The for loop takes extra O(26) to claculate the maximum frequency.

// Space Complexity: O(26) . Hash array to store all the characters.




//Optimall

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/1.png-3moQn4P6
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/2.png-90ijUj-n
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/3.png-HS4__G8i
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/4.png-UjimwXbg
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/5.png-AgpJAUuT
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/6.png-cWGAPCmY
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/7.png-SNs1topJ
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Repeating%20Character%20Replacement/8.png-VLHPrVs1



class Solution {

    /*Function to find the longest substring 
    with at most k characters replaced*/
    characterReplacement(s, k) {
        /* Variable to store the maximum
        length of substring found*/
        let maxLen = 0;
        
        /* Variable to track the maximum frequency
        of any single character in the current window*/
        let maxFreq = 0;
        
        // Pointers to maintain the current window [l, r]
        let l = 0, r = 0;
        
        // Hash array to count frequencies of characters
        let hash = new Array(26).fill(0);

        // Iterate through each starting point of substring
        while (r < s.length) {
            
            /* Update frequency of current
            character in the hash array*/
            hash[s.charCodeAt(r) - 'A'.charCodeAt(0)]++;
            
            // Update max frequency encountered
            maxFreq = Math.max(maxFreq, hash[s.charCodeAt(r) - 'A'.charCodeAt(0)]);
            
            // Check if current window is invalid
            if ((r - l + 1) - maxFreq > k) {
                // Slide the left pointer to make the window valid again
                hash[s.charCodeAt(l) - 'A'.charCodeAt(0)]--;
                
                // Move left pointer forward
                l++;
            }
            
            /* Update maxLen with the length
            of the current valid substring*/
            maxLen = Math.max(maxLen, r - l + 1);
            
            // Move right pointer forward to expand window
            r++;
        }

        /* Return the maximum length of substring
        with at most k characters replaced*/
        return maxLen;
    }
}

let s = "AABABBA";
let k = 2;

// Create an instance of Solution class
let sol = new Solution();

let len = sol.characterReplacement(s, k);

// Print the result
console.log(`Maximum length of substring with at most ${k} characters replaced: ${len}`);



// Complexity Analysis: 
// Time Complexity:O(N), where N is the size of the array. The right pointer runs for N times.

// Space Complexity: O(26) . Hash array to store all the characters.
