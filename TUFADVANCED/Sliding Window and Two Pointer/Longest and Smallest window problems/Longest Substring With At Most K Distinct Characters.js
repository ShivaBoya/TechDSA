// Longest Substring With At Most K Distinct Characters
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s and an integer k.Find the length of the longest substring with at most k distinct characters.


// Examples:
// Input : s = "aababbcaacc" , k = 2

// Output : 6

// Explanation : The longest substring with at most two distinct characters is "aababb".

// The length of the string 6.

// Input : s = "abcddefg" , k = 3

// Output : 4

// Explanation : The longest substring with at most three distinct characters is "bcdd".

// The length of the string 4.

// Input : s = "abccab" , k = 4

// Output:
// 3
// 4
// 6
// 5

// Submit
// Constraints:
// 1 <= s.length <= 105
// 1 <= k <= 26

// Similar Problems

// Hint 1
// Use the two-pointer/sliding window technique with a hashmap to track character frequencies. Expand the window by adding characters until the count of distinct characters exceeds k. Shrink the window from the left until the distinct character count is at most k.

// Hint 2
// Instead of storing just counts, track the last occurrence of each character in an ordered dictionary. When the distinct count exceeds k, remove the leftmost character based on its last occurrence.





//Brute
class Solution {
    /* Function to find the maximum length of 
    substring with at most k distinct characters */
    kDistinctChar(s, k) {
        
        /* Variable to store the 
        maximum length of substring*/
        let maxLen = 0;  
        
        /* Map to track the count of each
        character in the current window*/
        let mpp = new Map();
        
        /* Iterate through each starting
        point of the substring*/
        for(let i = 0; i < s.length; i++){
            // Clear map for a new starting point
            mpp.clear();
            
            for(let j = i; j < s.length; j++){
                
                // Add the current character to the map
                let c = s.charAt(j);
                mpp.set(c, (mpp.get(c) || 0) + 1);
                
                /* Check if the number of distinct 
                characters is within the limit*/
                if(mpp.size <= k){
                    
                    /* Calculate the length of
                    the current valid substring*/
                    maxLen = Math.max(maxLen, j - i + 1);
                }
                else break;
            }
        }
        
        // Return the maximum length found
        return maxLen;
    }
}

let s = "aaabbccd";
let k = 2;

//Create an instance of Solution class
let sol = new Solution();

let len = sol.kDistinctChar(s, k);

//Print the output
console.log(`Maximum length of substring with at most ${k} distinct characters: ${len}`);


// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the array. As for every element of the array the inner loop runs for N times.

// Space Complexity: O(k), as at most the map data structure is holding k elements.



//Better


https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/1.png-eN2RjTMq
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/2.png-QtWOKmCc
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/3.png--lYDJPHV
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/4.png-iS4As-VC
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/5.png-P6W7WD0L
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/6.png-MtNqSqF4
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/7.png-9KTT2iPu
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/8.png-GR9zZRQP
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Longest%20Substring%20With%20At%20Most%20K%20Distinct%20Characters/9.png-s-4QR9UE






class Solution {
    /* Function to find the length of the longest 
    substring with at most k distinct characters*/
    kDistinctChar(s, k) {
        
        /* Initialize left pointer, right pointer,
        and maximum length of substring*/
        let l = 0, r = 0, maxLen = 0;
        
        // Hash map to store character frequencies
        let mpp = new Map();
        
        while (r < s.length) {
            // Increment frequency of current character
            if (mpp.has(s[r])) {
                mpp.set(s[r], mpp.get(s[r]) + 1);
            } else {
                mpp.set(s[r], 1);
            }
            
            /* If the number of distinct characters 
            exceeds k, shrink the window from the left*/
            while (mpp.size > k) {
                
                // Decrement frequency of character at left pointer
                if (mpp.has(s[l])) {
                    mpp.set(s[l], mpp.get(s[l]) - 1);
                    if (mpp.get(s[l]) === 0) {
                        
                        /* Remove character from map if
                        its frequency becomes zero*/
                        mpp.delete(s[l]);
                    }
                }
                // Move left pointer to the right
                l++;
            }
            
            /* Update maximum length of substring with 
            at most k distinct characters found so far*/
            if (mpp.size <= k) {
                maxLen = Math.max(maxLen, r - l + 1);
            }
            
            // Move right pointer
            r++;
        }
        
        // Return the maximum length found
        return maxLen;
    }
}

// Main function to test the solution
let s = "aaabbccd";

//Create an instance of Solution class
let sol = new Solution();

let res = sol.kDistinctChar(s, 2);

// Output the result
console.log(`The maximum length of substring with at most 2 distinct characters is: ${res}`);

// Complexity Analysis: 
// Time Complexity:O(2N), where N is the size of the array. As the other while loop runs for N time and the inner while loop runs for N time in total throghto the program. Ignore the contribution of map data structure in the time complexity as size of the map is extremely small.

// Space Complexity: O(k) , as at most the map data structure is holding k elements.





//Optimal

class Solution {
    
    /*Function to find the maximum length of 
    substring with at most k distinct characters*/
    kDistinctChar(s, k) {
        
        // Length of the input string
        let n = s.length;  
        
        /* Variable to store the 
        maximum length of substring */
        let maxLen = 0;  
        
        /* Map to track the count of each
        character in the current window */
        let mpp = new Map();
        
        // Pointers for the sliding window approach
        let l = 0, r = 0;
        
        while(r < n){
            let charR = s[r];
            mpp.set(charR, (mpp.get(charR) || 0) + 1);
            
            /* If number of different characters exceeds
             k, shrink the window from the left*/
            if(mpp.size > k){
                let charL = s[l];
                mpp.set(charL, mpp.get(charL) - 1);
                if(mpp.get(charL) === 0){
                    mpp.delete(charL);
                }
                l++;
            }
            
            /* If number of different characters 
            is at most k, update maxLen*/
            if(mpp.size <= k){
                maxLen = Math.max(maxLen, r - l + 1);
            }
            
            r++;
        }
        
        // Return the maximum length
        return maxLen;
    }
}

// Main function
let sol = new Solution();
let s = "aaabbccd";  
let k = 2;

let len = sol.kDistinctChar(s, k);

// Print the result
console.log(`Maximum length of substring with at most ${k} distinct characters: ${len}`);



// Complexity Analysis: 
// Time Complexity:O(N), where N is the size of the array. As the other while loop runs for N times only. Ignore the contribution of map data structure in the time complexity as size of the map is extremely small.

// Space Complexity: O(k) , as at most the map data structure is holding k elements.

