// Z function
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings, one is a text string, text, and the other is a pattern string, pattern. Print the indexes of all occurrences of the pattern string in the text string using the Z function algorithm. Use 0-based indexing while returning the indices.


// Examples:
// Input: text = "xyzabxyzabxyz", pattern = "xyz"



// Output: 0 5 10



// Expalanation : The pattern "xyz" occurs three times in text, starting at indices 0, 5, and 10.

// Input: text = "cabcdab", pattern = "abc"



// Output: 1



// Expalanation : The pattern "abc" occurs one time in text, starting at index 1.

// Input: text = "aaabaaaabaaa", pattern = "aa"

// Output:
// 1 2 5 6 7 10 11
// 0 1 4 5 6 9 10
// 0 1 4 5 9 10
// 1 2 5 6 10 11

// Submit
// Constraints:
// 1<= text.length, pattern.length <=5*104

// Hint 1
// "Concatenate pattern, a separator ($), and text: S = \text{pattern} + ""$"" + \text{text} This ensures that if pattern exists in text, the Z-array will contain prefix matches at corresponding indices."

// Hint 2
// The Z-array at index i gives the longest prefix of S starting at i that matches the prefix of S. If Z[i] == len(pattern), it means pattern appears in text at index i - (len(pattern) + 1). If Z[i] matches pattern length, compute the starting index in text using offset correction.





//Brute
class Solution {
    
    // Compute the Z array for the combined string
    computeZarray(s) {
        let n = s.length; // size of string
    
        let Z = new Array(n).fill(0); // Z-array
        
        // For every character
        for(let i = 1; i < n; i++) {
            // Increment Z[i] till the characters matches with the prefix
            while(i + Z[i] < n && s[i + Z[i]] === s[Z[i]]) {
                Z[i]++;
            }
        }
        
        return Z; // Return the computed Z-array
    }
    
    // Function to find all indices of pattern in text
    search(text, pattern) {
        let s = pattern + '$' + text; // Combined string
        
        // Function call to find the Z array for the combined string
        let Z = this.computeZarray(s);
        
        // Length of pattern and text
        let n = text.length, m = pattern.length;
        
        // To store the result
        let ans = [];
        
        // Iterate on the combined string after the delimiter
        for(let i = m + 1; i < s.length; i++) {
            if(Z[i] === m) ans.push(i - (m + 1));
        }
        
        return ans;
    }
}

// Example usage:
let text = "xyzabxyzabxyz";
let pattern = "xyz";

// Creating an instance of the solution class
let sol = new Solution();

// Function call to find all indices of pattern in text
let ans = sol.search(text, pattern);

for(let ind of ans) {
    process.stdout.write(ind + " ");
}


// Complexity Analysis:
// Time Complexity: O(N2), where N is the length of the combined string S
// Computing the Z-array using brute force takes O(N2) time and finding the matches requires iterating on the Z-array taking O(N) time.

// Space Complexity: O(N), to store the Z-array.





//Optimal




class Solution {

    // Compute the Z array for the combined string
    computeZarray(s) {
        let n = s.length; // size of string

        let Z = new Array(n).fill(0); // Z-array

        // Pointers to mark the window
        let left = 0, right = 0;

        // For every character
        for(let i = 1; i < n; i++) {

            // Out of window
            if(i > right) {
                while(i + Z[i] < n && s[i + Z[i]] === s[Z[i]]) {
                    Z[i]++;
                }
            }

            // Else (Inside the window)
            else {
                // Check for inside
                if(i + Z[i - left] <= right) {
                    Z[i] = Z[i - left];
                }

                // Else compute again using brute force method
                else {
                    Z[i] = right - i + 1; // Take the answer till boundary

                    // Start matching beyond boundary using brute force
                    while(i + Z[i] < n && s[i + Z[i]] === s[Z[i]]) {
                        Z[i]++;
                    }
                }
            }

            left = i;
            right = i + Z[i] - 1; // Update the window
        }

        return Z; // Return the computed Z-array
    }

    // Function to find all indices of pattern in text
    search(text, pattern) {
        let s = pattern + '$' + text; // Combined string

        // Function call to find the Z array for the combined string
        let Z = this.computeZarray(s);

        // Length of pattern and text
        let n = text.length, m = pattern.length;

        // To store the result
        let ans = [];

        // Iterate on the combined string after the delimiter
        for(let i = m + 1; i < s.length; i++) {
            if(Z[i] === m) {
                ans.push(i - (m + 1));
            }
        }

        return ans;
    }
}

// Example usage:
let text = "xyzabxyzabxyz";
let pattern = "xyz";

// Creating an instance of the solution class
let sol = new Solution();

// Function call to find all indices of pattern in text
let ans = sol.search(text, pattern);

for(let ind of ans) {
    process.stdout.write(ind + " ");
}



// Complexity Analysis:
// Time Complexity: O(N), where N is the length of the combined string S
// Computing the Z-array using modified approach takes O(N) time as each character of the string is processed at most once. And finding the matches requires iterating on the Z-array taking O(N) time.

// Space Complexity: O(N), to store the Z-array.