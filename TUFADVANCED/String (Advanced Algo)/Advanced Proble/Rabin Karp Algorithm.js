// Rabin Karp Algorithm
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string text and a string pattern, implement the Rabin-Karp algorithm to find the starting index of all occurrences of pattern in text. If pattern is not found, return an empty list.


// Examples:
// Input: text = "ababcabcababc", pattern = "abc"



// Output: [2, 5, 10]



// Expalanation : The pattern "abc" is found at indices 2, 5, and 10 in the text.

// Input: text = "hello", pattern = "ll"



// Output: [2]



// Explanation: The pattern "ll" is found at index 2 in the text.

// Input: text = "abcdef", pattern = "gh"

// Output:
// [0]
// []
// [0,1,2,3,4]
// [4]

// Submit
// Constraints:
// 1<= text.length, pattern.length <=5*104

// Similar Problems

// Hint 1
// "Compute the hash of the pattern and the first window (substring of same length) in text. Slide the window across text, updating the hash incrementally (rolling hash). If a hash match occurs, verify the actual substring (to avoid false positives due to hash collisions). Store the starting index if pattern matches."

// Hint 2
// "The hash function is computed as: H=(i=0 ∑m−1 ord(s[i])×base (m−i−1))modprime, where base (e.g., 31 or 101) and prime (e.g., large prime like 1e9+7) are chosen for minimizing hash collisions. The rolling hash update (for next window) is: H new =(H old−ord(s[i])×base (m−1))×base+ord(s[i+m])."




//Brute



class Solution {
    // Function to find the starting index of all occurrences of pattern in text
    search(pat, txt) {
        let n = pat.length;
        let m = txt.length;
        
        // List to store the result
        let ans = [];
        
        // Traverse the text string
        for (let i = 0; i <= m - n; i++) {
            let flag = true;
            
            // Check for every character in pattern
            for (let j = 0; j < n; j++) {
                
                // If characters does not match
                if (txt[i + j] !== pat[j]) {
                    flag = false; // Set the flag as false
                    break;
                }
            }
            
            // if the pattern is found, store the index
            if (flag) ans.push(i);
        }
        
        return ans; // Return the stored result
    }
}

// Main code
const txt = "hello";
const pat = "ll";

// Creating an instance of Solution class
const sol = new Solution();

/* Function call to find the starting index of 
all occurrences of pattern in text */
const ans = sol.search(pat, txt);

// Output
console.log("The starting indices of all occurrences of", pat, "in", txt, "are:", ans.join(" "));


// Complexity Analysis:
// Time Complexity: O(M*N) (where M and N are the lengths of text and pattern respectively)
// The outer loop iterates (M-N+1) times. For each position, the inner loop (the character-by-character comparison between the pattern and text) takes O(N) time in the worst case. taking overall O(M*N) time.

// Space Complexity: O(K), because the code uses a constant space and the output list requires O(K) space where K is the number of times the pattern appears in the text.











//Optimall



class Solution {
    // Function to find the starting index of all occurrences of pattern in text
    search(pat, txt) {
        let n = pat.length;
        let m = txt.length;
        
        // Primes for Rabin karp algorithm
        let p = 7, mod = 101;
        
        // To store the hash values of pattern and substring of text
        let hashPat = 0, hashText = 0;
        
        let pRight = 1, pLeft = 1;
        
        // Computing the initial hash values
        for (let i = 0; i < n; i++) {
            hashPat = (hashPat + ((pat.charCodeAt(i) - 'a'.charCodeAt(0) + 1) * pRight) % mod) % mod;
            hashText = (hashText + ((txt.charCodeAt(i) - 'a'.charCodeAt(0) + 1) * pRight) % mod) % mod;
            pRight = (pRight * p) % mod;
        }
        
        // List to store the result
        let ans = [];
        
        // Traverse the text string
        for (let i = 0; i <= m - n; i++) {
            
            // If the hash value matches
            if (hashPat === hashText) {
                // Add the index of the result if the substring matches
                if (txt.substring(i, i + n) === pat) ans.push(i);
            }
            
            // Updating the hash values
            if (i < m - n) {
                hashText = (hashText - ((txt.charCodeAt(i) - 'a'.charCodeAt(0) + 1) * pLeft) % mod + mod) % mod;
                hashText = (hashText + ((txt.charCodeAt(i + n) - 'a'.charCodeAt(0) + 1) * pRight) % mod) % mod;
                hashPat = (hashPat * p) % mod;
                
                // Updating the prime multiples
                pLeft = (pLeft * p) % mod;
                pRight = (pRight * p) % mod;
            }
        }
        
        return ans; // Return the stored result
    } 
}

function main() {
    let txt = "ababcabcababc";
    let pat = "abc";
    
    // Creating an instance of Solution class
    let sol = new Solution();
    
    /* Function call to find the starting index
    of all occurrences of pattern in text */
    let ans = sol.search(pat, txt);
    
    // Output
    console.log("The starting indices of all occurrences of " + pat + " in " + txt + " are: " + ans.join(" "));
}

main();


// Complexity Analysis:
// Time Complexity: O(M), where M is the length of the text string.

// The pattern and first substring's hash values are computed in O(N). The algorithm slides the window across the taking text O(M-N+1) time. In the best/average case, hash collisions are rare, meaning most iterations involve only constant-time hash updates. Thus, the overall time complexity comes out to be O(M).

// Space Complexity: O(K), because the code uses a constant space and the output list requires O(K) space where K is the number of times the pattern appears in the text.
