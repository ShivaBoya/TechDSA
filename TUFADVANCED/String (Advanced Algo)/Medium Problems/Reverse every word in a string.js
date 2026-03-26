// Reverse every word in a string
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an input string, containing upper-case and lower-case letters, digits, and spaces( ' ' ). A word is defined as a sequence of non-space characters. The words in s are separated by at least one space.



// Return a string with the words in reverse order, concatenated by a single space.


// Examples:
// Input: s = "welcome to the jungle"



// Output: "jungle the to welcome"



// Explanation: The words in the input string are "welcome", "to", "the", and "jungle". Reversing the order of these words gives "jungle", "the", "to", and "welcome". The output string should have exactly one space between each word.

// Input: s = " amazing coding skills "



// Output: "skills coding amazing"



// Explanation: The input string has leading and trailing spaces, as well as multiple spaces between the words "amazing", "coding", and "skills". After trimming the leading and trailing spaces and reducing the multiple spaces between words to a single space, the words are "amazing", "coding", and "skills". Reversing the order of these words gives "skills", "coding", and "amazing". The output string should not have any leading or trailing spaces and should have exactly one space between each word.

// Input: s = "openAI is innovative"

// Output:
// innovative is openAI
// evitavonni is openAI
// innovative is IAnepo
// evitavonni si IAnepo

// Submit
// Constraints:
// 1 <= s.length <= 104
// s contains English letters (upper-case and lower-case), digits, and spaces ' '.
// There is at least one word in s.

// Hint 1
// "Splitting the string into words using split(), which automatically removes extra spaces. Reversing the list of words. Joining them back with a single space."

// Hint 2
// "Iterating through the string in reverse, extracting words character-by-character, and storing them in a list. Reconstructing the sentence with spaces in between."



///Brute




class Solution {
    // Function to reverse every word in the given string
    reverseWords(s) {
        let n = s.length; // Length of string
        
        // List to store the words present in string
        let words = [];
        
        // Pointers to mark the start and end of a word
        let start, end;
        
        let i = 0;
        while (i < n) {
            
            // Finding the first character of a word (if any)
            while (i < n && s[i] === ' ') i++;
            
            // If no word is found, break 
            if (i >= n) break;
            
            start = i; // Storing the index of first character of word
            
            // Finding the last character of the word
            while (i < n && s[i] !== ' ') i++;
            
            end = i - 1; // Storing the index of last character of word
            
            // Add the found word to the list of words
            let wordFound = s.slice(start, end + 1);
            words.push(wordFound);
        }
        
        let ans = "";
        
        // Adding all the words to result in the reverse order 
        for (let i = words.length - 1; i >= 0; i--) {
            ans += words[i];
            
            // Adding spaces in between words
            if (i !== 0) ans += ' ';
        }
        
        return ans; // Return the stored result
    }
}

// Main block
const s = " amazing coding skills ";

// Creating an instance of Solution class
const sol = new Solution();

// Function call to reverse every word in the given string
const ans = sol.reverseWords(s);

// Output
console.log("Input string:", s);
console.log("After reversing every word:", ans);




// Complexity Analysis:
// Time Complexity: O(n) (where n is the length of the input string)

// The input string is scanned once to extract words, taking O(n) time, where n is the length of the input string.
// Each word is stored in a list and then concatenated in reverse order, which also takes O(n).


// Space Complexity: O(n)
// The words list stores each extracted word, requiring O(k) space, where k is the total number of characters in all words (essentially O(n)).
// The result string requires O(n) space as well.



//Optimall



class Solution {
    reverseString(s, start, end) {
        while (start < end) {
            let temp = s[start];
            s[start] = s[end];
            s[end] = temp;
            start++;
            end--;
        }
    }

    reverseWords(s) {
        let arr = s.split('');
        let n = arr.length;

        // Reverse the entire string
        this.reverseString(arr, 0, n - 1);

        let i = 0, j = 0, start = 0, end = 0;

        while (j < n) {
            // Skip spaces
            while (j < n && arr[j] === ' ') j++;
            if (j === n) break;

            start = i;

            // Copy the word characters forward
            while (j < n && arr[j] !== ' ') {
                arr[i++] = arr[j++];
            }

            end = i - 1;

            // Reverse the current word using start and end
            this.reverseString(arr, start, end);

            // Add a space after the word if it's not the last word
            if (j < n) {
                arr[i++] = ' ';
            }
        }

        // Remove trailing space if present
        if (i > 0 && arr[i - 1] === ' ') i--;

        return arr.slice(0, i).join('');
    }
}

// Main
const s = " amazing coding skills ";

// Creating an instance of Solution class
const sol = new Solution();

// Function call to reverse every word in the given string
const ans = sol.reverseWords(s);

// Output
console.log("Input string:", s);
console.log("After reversing every word:", ans);



// Complexity Analysis:
// Time Complexity: O(n) (where n is the length of the input string)

// The input string is reversed firstly, taking O(n) time.
// The string is then traversed taking another O(n) time.
// Every word encountered in the string is again reversed taking overall O(n) time.


// Space Complexity: O(1)
// There is no additional space used. The reversal is done in-place taking O(1) or constant space.

// Note that the space complexity for the Java solution will be O(N) because of the conversion of the given String to a character array. This is done because Strings are immutable in Java.
