// Word ladder II
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two distinct words startWord and targetWord, and a list denoting wordList of unique words of equal lengths. Find all shortest transformation sequence(s) from startWord to targetWord. You can return them in any order possible.



// In this problem statement, we need to keep the following conditions in mind:



// A word can only consist of lowercase characters.

// Only one letter can be changed in each transformation.

// Each transformed word must exist in the wordList including the targetWord.

// startWord may or may not be part of the wordList.

// Return an empty list if there is no such transformation sequence.


// Examples:
// Input: startWord = "der", targetWord = "dfs", wordList = ["des", "der", "dfr", "dgt", "dfs"]



// Output: [ [ “der”, “dfr”, “dfs” ], [ “der”, “des”, “dfs”] ]



// Explanation: The length of the smallest transformation sequence here is 3.

// Following are the only two shortest ways to get to the targetWord from the startWord :

// "der" -> ( replace ‘r’ by ‘s’ ) -> "des" -> ( replace ‘e’ by ‘f’ ) -> "dfs".

// "der" -> ( replace ‘e’ by ‘f’ ) -> "dfr" -> ( replace ‘r’ by ‘s’ ) -> "dfs".

// Input: startWord = "gedk", targetWord= "geek", wordList = ["geek", "gefk"]



// Output: [ [ “gedk”, “geek” ] ]



// Explanation: The length of the smallest transformation sequence here is 2.

// Following is the only shortest way to get to the targetWord from the startWord :

// "gedk" -> ( replace ‘d’ by ‘e’ ) -> "geek".

// Input: startWord = "abc", targetWord = "xyz", wordList = ["abc", "ayc", "ayz", "xyz"]

// Output:
// [["abc","ayz", "ayc", "xyz"]]
// [["abc", "ayc", "abc", "xyz"]]
// []
// [["abc", "ayc", "ayz", "xyz"]]

// Submit
// Constraints:
// N= Number of Words
// M= Length of Word
// 1 ≤ N ≤ 100
// 1 ≤ M ≤ 10

// Similar Problems

// Hint 1
// "Bidirectional BFS is optimal, reducing the search space by simultaneously expanding from startWord and targetWord until they meet in the middle. Instead of storing only distances, we store parent mappings to track how each word was reached, allowing us to reconstruct all shortest paths efficiently."

// Hint 2
// "After finding the shortest path depth using BFS, we use Depth-First Search (DFS) or backtracking to reconstruct all possible sequences. The parent mapping stores how each word was reached during BFS, and DFS



https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20II/-Cmbn7So-




//Word Ladder (Part 1)


class Solution {
    
    /* Function to determine number of steps
    to reach from start word to target word */
    findSequences(beginWord, endWord, wordList) {
        // To store the answer
        const ans = [];
        
        // Queue data structure to store 
        // the sequence of transformations
        const q = [];
        
        // Add all the words to a hashset
        const st = new Set(wordList);
        
        // Add the sequence containing starting word to queue
        q.push([beginWord]);
        
        // Erase starting word from set if it exists
        st.delete(beginWord);
        
        // Set to store the words that must be deleted 
        // after traversal of a level is complete
        const toErase = new Set();
        
        // Until the queue is empty
        while (q.length > 0) {
            
            // Size of queue
            const size = q.length;
            
            // Traversing all words in current level
            for (let i = 0; i < size; i++) {
                
                // Sequence 
                const seq = q.shift();
                
                // Last added word in sequence
                let word = seq[seq.length - 1];
                
                // If the last word same as end word
                if (word === endWord) {
                    // Add the sequence to the answer
                    if (ans.length === 0) {
                        ans.push([...seq]);
                    }
                    else if (ans[ans.length - 1].length === 
                             seq.length) {
                        ans.push([...seq]);
                    }
                }
                
                // Iterate on every character
                for (let pos = 0; pos < word.length; pos++) {
                    
                    // Original letter
                    const original = word[pos];
                    
                    // Replacing current character with
                    // letters from 'a' to 'z' to match 
                    // any possible word from set
                    for (let ch = 97; ch <= 122; ch++) {
                        word = word.slice(0, pos) + 
                               String.fromCharCode(ch) + 
                               word.slice(pos + 1);
                        
                        // Check if it exists in the set
                        if (st.has(word)) {
                            // Update the sequence
                            seq.push(word);
                            
                            // Push in the queue
                            q.push([...seq]);
                            
                            // Add the word to erase map
                            toErase.add(word);
                            
                            // Backtracking step
                            seq.pop();
                        }
                    }
                    
                    // Update the original letter back
                    word = word.slice(0, pos) + 
                           original + 
                           word.slice(pos + 1);
                }
            }
            
            // Erase all the words in set after
            // traversal of a level is completed
            for (const it of toErase) st.delete(it);
            toErase.clear();
            
            // If answer is found, break
            if (ans.length > 0) break;
        }
        
        // Return the result found
        return ans;
    }
}

const main = () => {
    
    const beginWord = "der";
    const endWord = "dfs";
    const wordList = ["des", "der", "dfr", "dgt", "dfs"];
    
    // Creating an instance of 
    // Solution class
    const sol = new Solution();
    
    // Function call to determine number of 
    // steps to reach from start word to target word
    const ans = sol.findSequences(beginWord, endWord, wordList);
    
    // Output
    console.log("The different sequences are:");
    for (const sequence of ans) {
        console.log(sequence.join(" "));
    }
};

main();




// Complexity Analysis:
// Time Complexity: O(N*M*26)

// In the worst case, the steps required to reach from startWord to targetWord can go up to N. During each step, all the characters for the word are replaced from 'a' to 'z' taking O(M*26) time.
// Adding all the words in wordList takes O(N) time.
// Each word is enqueued and dequeued at most once, leading to O(N) queue operations.
// Checking if a word exists in the set and removing a word from the set takes O(1) on average. If there are N words, there are O(N) set operations.
// Note: If an ordered set is used in place of an unordered set then there will be a logN factor adding to the time complexity, since delete and update operations take O(logN) time for the ordered set.
// Space Complexity: O(N*M)
// A HashSet is used to store words in wordList taking O(N) space. In the worst case, the queue will store all possible sequences leading to a space requirement of O(N*M). Storing the result in a list will take O(N*M) space.


//Word Ladder(Part 11)

https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20II/w1.drawio%20(1).png-7hdLsClj
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20II/w2.drawio.png-YdrKZIPq
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Word%20ladder%20II/w3.drawio.png-CINn6ap4
class Solution {
    /* Function call to add the shortest 
    transformation using backtracking */
    dfs(word, beginWord, seq, mpp, ans) {
        
        // If the sequence is complete
        if (word === beginWord) {
            
            // Reverse the sequence
            seq.reverse();
            
            // Store in the result
            ans.push([...seq]);
            
            // Reverse again for other possible sequences
            seq.reverse();
            
            // Return
            return;
        }
        
        // Steps to reach the word
        const val = mpp.get(word);
        
        // Try all possible transformations
        for (let i = 0; i < word.length; i++) {
            const original = word[i];
            
            for (let chCode = 'a'.charCodeAt(0); 
                 chCode <= 'z'.charCodeAt(0); 
                 chCode++) {
                     
                const ch = String.fromCharCode(chCode);
                const transformed_word = word.substring(0, i) + ch + 
                                         word.substring(i + 1);
                
                // If a possible transformation is found
                if (mpp.has(transformed_word) && 
                    mpp.get(transformed_word) + 1 === val) {
                    
                    // Update the sequence
                    seq.push(transformed_word);
                    
                    // Make recursive DFS call
                    this.dfs(transformed_word, beginWord, seq, mpp, ans);
                    
                    // Pop back for backtracking
                    seq.pop();
                }
            }
            
            word = word.substring(0, i) + original + word.substring(i + 1);
        }
    }

    /* Function to determine number of steps 
    to reach from start word to target word */
    findSequences(beginWord, endWord, wordList) {
        
        // Length of words
        const len = beginWord.length;
        
        // Add all the words to a hashset
        const st = new Set(wordList);
                                  
        // Hash map to store the minimum steps needed to reach a word
        const mpp = new Map();
        
        // Queue for BFS traversal
        const q = [];
        
        // Pushing initial word in the queue
        q.push(beginWord);
        
        // Erasing the initial word from the set if it exists
        st.delete(beginWord);
        
        // Step count
        let steps = 1;
        
        // Storing the initial pair in map
        mpp.set(beginWord, steps);
        
        // Until the queue is empty
        while (q.length) {
            
            // Get the word and steps
            let word = q.shift();
            steps = mpp.get(word);

            // Check for every possible transformation
            for (let i = 0; i < len; i++) {
                const original = word[i];
                
                for (let chCode = 'a'.charCodeAt(0); 
                     chCode <= 'z'.charCodeAt(0); 
                     chCode++) {
                         
                    const ch = String.fromCharCode(chCode);
                    const transformed_word = word.substring(0, i) + 
                                             ch + 
                                             word.substring(i + 1);
                    
                    // If a possible transformation is found
                    if (st.has(transformed_word)) {
                        
                        // Store it in map
                        mpp.set(transformed_word, steps + 1);
                        
                        // Push in the queue
                        q.push(transformed_word);
                        
                        // Erase word from list
                        st.delete(transformed_word);
                    }
                }
                
                word = word.substring(0, i) + original + 
                       word.substring(i + 1);
            }
        }

        /* Return an empty list if reaching the 
        target word is not possible */
        if (!mpp.has(endWord)) 
            return [];
        
        // To store the answer
        const ans = [];
        
        // To store the possible sequence of transformations
        const seq = [endWord];
        
        // Backtracking step
        this.dfs(endWord, beginWord, seq, mpp, ans);
        
        // Return the computed result
        return ans;
    }
}

// Main function to test the Solution class
(function main() {
    const beginWord = "der", endWord = "dfs";
    const wordList = ["des", "der", "dfr", "dgt", "dfs"];
    
    // Creating an instance of Solution class
    const sol = new Solution();
    
    /* Function call to determine number of steps 
    to reach from start word to target word */
    const ans = sol.findSequences(beginWord, endWord, wordList);
    
    // Output
    console.log("The different sequences are:");
    ans.forEach(seq => {
        console.log(seq.join(" "));
    });
})();


// Complexity Analysis:
// Time Complexity: O(N*M)

// Creating a set from the word list takes O(N).
// The queue can contain up to N words in the worst case. For each word, all possible M character positions are changed to 26 different letters taking overall O(N*M*26) time.
// In the worst case, the DFS might explore all possible sequences from the target word back to the start word.
// Space Complexity: O(N2*M)
// The set and map will store all the words each having M length taking O(N*M) space. The queue space will also be O(N*M) in the worst case. In the worst case, the result list will store all possible transformations ( which is N in the worst case) making the space requirement of O(N2*M)