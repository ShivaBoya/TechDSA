// Number of Substrings Containing All Three Characters
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s , consisting only of characters 'a' , 'b' , 'c'.Find the number of substrings that contain at least one occurrence of all these characters 'a' , 'b' , 'c'.


// Examples:
// Input : s = "abcba"

// Output : 5

// Explanation : The substrings containing at least one occurrence of the characters 'a' , 'b' , 'c' are "abc" , "abcb" , "abcba" , "bcba" , "cba".

// Input : s = "ccabcc"

// Output : 8

// Explanation : The substrings containing at least one occurrence of the characters 'a' , 'b' , 'c' are "ccab" , "ccabc" , "ccabcc" , "cab" , "cabc" , "cabcc" , "abc" , "abcc".

// Input : s = "abccba"

// Output:
// 4
// 9
// 7
// 5

// Submit
// Constraints:
// 1 <= s.length <= 5*104
// s consist only of characters 'a' , 'b' , 'c'.

// Hint 1
// Use a sliding window to determine all substrings that contain at least one occurrence of the characters 'a', 'b', and 'c'.

// Hint 2
// Maintain a frequency map (or array of size 3, one for each of 'a', 'b', and 'c') to track the count of each character in the current window.




//Brute


class Solution {
    /* Function to find the number of substrings 
    containing all characters 'a', 'b', 'c' in string s. */
    numberOfSubstrings(s) {
        let count = 0;
        
        // Iterate through each starting point of substring
        for (let i = 0; i < s.length; ++i) {
            
            // Array to track presence of 'a', 'b', 'c'
            let hash = [0, 0, 0];
            
            // Iterate through each ending point of substring
            for (let j = i; j < s.length; ++j) {
                
                // Mark current character in hash
                hash[s.charCodeAt(j) - 'a'.charCodeAt(0)] = 1;
                
                /* Check if all characters
                'a', 'b', 'c' are present*/
                if (hash[0] + hash[1] + hash[2] === 3) {
                    
                    // Increment count for valid substring
                    count++; 
                }
            }
        }
        // Return the total count of substrings
        return count;
    }
}

let s = "bbacba";

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.numberOfSubstrings(s);

// Print the result
console.log(`Number of substrings containing 'a', 'b', 'c' in "${s}" is: ${ans}`);



// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the string. The outer loop runs for N time and for each character the inner loop also runs for N times.

// Space Complexity: O(1) . As no significant amount of extra space is used.







//Optimal

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/1.png-_q2TfOmm
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/2.png-_sy6nK-_
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/3.png-IVcKCkhX
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/4.png-FNsXrwjF
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/5.png-RIV9cIaZ
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/6.png-uFZQ_aR4
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/7.png-bJT7CjSV
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/8.png-l2CKhALM
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Counting%20Subarrays%20and%20Substrings%20Problems/Number%20of%20Substrings%20Containing%20All%20Three%20Characters/9.png-FMGyykoP


class Solution {
    /* Function to find the number of substrings 
    containing all characters 'a', 'b', 'c' in string s. */
    numberOfSubstrings(s) {
        
        /* Array to store the last seen
        index of characters 'a', 'b', 'c'*/
        let lastSeen = [-1, -1, -1];
        
        let count = 0;
        
        // Iterate through each character in string s
        for (let i = 0; i < s.length; ++i) {
            
            // Update lastSeen index for current character
            lastSeen[s.charCodeAt(i) - 'a'.charCodeAt(0)] = i;
            
            /* Check if all characters 'a',
            'b', 'c' have been seen*/
            if (lastSeen[0] !== -1 && lastSeen[1] !== -1 && lastSeen[2] !== -1) {
                
                /* Count valid substrings
                ending at current index*/
                count += 1 + Math.min(lastSeen[0], lastSeen[1], lastSeen[2]);
            }
        }
        
        // Return the total count of substrings
        return count;
    }
}

// Test the solution
let s = "bbacba";

// Create an instance of Solution class
let sol = new Solution();

let ans = sol.numberOfSubstrings(s);

// Print the result
console.log(`Number of substrings containing 'a', 'b', 'c' in "${s}" is: ${ans}`);


// Complexity Analysis: 
// Time Complexity:O(N), where N is the size of the string. The outer loop runs for N time.

// Space Complexity: O(1) . As no significant amount of extra space is used.


