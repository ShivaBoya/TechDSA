// Word ladder I
// 100
// Hard
// Companies
// Hint
// IFQ
// Given are the two distinct words startWord and targetWord, and a list of size N, denoting wordList of unique words of equal size M. Find the length of the shortest transformation sequence from startWord to targetWord.



// Keep the following conditions in mind:



// A word can only consist of lowercase characters.
// Only one letter can be changed in each transformation.
// Each transformed word must exist in the wordList including the targetWord.
// startWord may or may not be part of the wordList


// Note: If there’s no possible way to transform the sequence from startWord to targetWord return 0.


// Examples:
// Input: wordList = ["des","der","dfr","dgt","dfs"], startWord = "der", targetWord = "dfs"

// Output: 3

// Explanation: The length of the smallest transformation sequence from "der" to "dfs" is 3 i.e. "der" -> (replace ‘e’ by ‘f’) -> "dfr" -> (replace ‘r’ by ‘s’) -> "dfs". So, it takes 3 different strings for us to reach the targetWord. Each of these strings are present in the wordList.

// Input: wordList = ["geek", "gefk"], startWord = "gedk", targetWord= "geek"

// Output: 2

// Explanation: The length of the smallest transformation sequence from "gedk" to "geek" is 2 i.e. "gedk" -> (replace ‘d’ by ‘e’) -> "geek" .

// So, it takes 2 different strings for us to reach the targetWord. Each of these strings are present in the wordList.

// Input: wordList = ["hot", "dot", "dog", "lot", "log"], startWord = "hit", targetWord = "cog"

// Output:
// 3
// 0
// 2
// 1

// Submit
// Constraints:
// N= Number of Words
// M= Length of Word
// 1 ≤ N ≤ 100
// 1 ≤ M ≤ 10

// Similar Problems

// Hint 1
// Insert all words from wordList into a set (for O(1) lookups). If targetWord is not in wordList, return 0 (since transformation is impossible). Use BFS starting from startWord, with each level representing a transformation step.

// Hint 2
// For each word at the front of the queue, generate all possible one-letter transformations and check if they exist in wordList. If a transformation leads to targetWord, return the current depth. If all possible


https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20I/4.drawio.png-j4lvbAK9
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20I/5.drawio.png-iEwVFuJS
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20I/6.drawio.png-CDZWM1aB





class Solution {
    
    /* Function to determine number of steps
    to reach from start ward to target word */
    wordLadderLength(startWord, targetWord, wordList) {
                            
        /* Queue data structure to store pair:
        {"word", steps to reach "word"} */
        let q = [{ word: startWord, steps: 1 }];

        // Add all the words to a hashset
        let st = new Set(wordList);
        
        /* Erase the starting word 
        from set (if it exists) */
        st.delete(startWord);
        
        // Until the queue is empty
        while (q.length > 0) {
            
            // Get the word from queue
            let { word, steps } = q.shift();

            // Return steps if target word is achieved
            if (word === targetWord)
                return steps;
            
            // Iterate on every character
            for (let i = 0; i < word.length; i++) {
                // Store the original letter 
                let original = word[i];
                
                /* Replacing current character with
                letters from 'a' to 'z' to match 
                any possible word from set */
                for (let ch = 97; ch <= 122; ch++) {
                    word = word.substring(0, i) + 
                        String.fromCharCode(ch) + 
                        word.substring(i + 1);
                    
                    // Check if it exists in the set
                    if (st.has(word)) {
                        
                        // Erase the word from set 
                        st.delete(word);
                        
                        // Add the transition to the queue
                        q.push({ word, steps: steps+1 });
                    }
                }
                
                // Update the original letter back
                word = word.substring(0, i) + 
                    original + 
                    word.substring(i + 1);
            }
        }
        
        /* If no transformation sequence 
        is found, return 0 */
        return 0;
    }
}

const startWord = "der", targetWord = "dfs";
const wordList = ["des","der","dfr","dgt","dfs"];

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to determine number of 
steps to reach from start ward to target word */
const ans = 
sol.wordLadderLength(startWord, targetWord, wordList);

// Output
console.log("Word ladder length is:", ans);





// Complexity Analysis:
// Time Complexity: O(N*M*26)

// In the worst case, the steps required to reach from startWord to targetWord can go up to N. During each step, all the characters for the word are replaced from 'a' to 'z' taking O(M*26) time.
// Adding all the words in wordList takes O(N) time.
// Note: If an ordered set is used in place of an unordered set, then there will be a logN factor adding to the time complexity, since delete and update operations take O(logN) time for the ordered set.
// Space Complexity: O(N)
// A Hashset is used to store words in wordList taking O(N) space.