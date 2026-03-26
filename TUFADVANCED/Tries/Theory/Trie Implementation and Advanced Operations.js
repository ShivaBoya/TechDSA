// Trie Implementation and Advanced Operations
// 100
// Hard
// Companies
// Hint
// IFQ
// Implement "TRIE” data structure from scratch with the following functions.

// Trie(): Initialize the object of this “TRIE” data structure.
// insert(“WORD”): Insert the string “WORD” into this “TRIE” data structure.
// countWordsEqualTo(“WORD”): Return how many times this “WORD” is present in this “TRIE”.
// countWordsStartingWith(“PREFIX”): Return how many words are there in this “TRIE” that have the string “PREFIX” as a prefix.
// erase(“WORD”): Delete one occurrence of the string “WORD” from the “TRIE”.

// Examples:
// Input : ["Trie", "insert", "countWordsEqualTo", "insert", "countWordsStartingWith", "erase", "countWordsStartingWith"]

// [ [], ["apple"], ["apple"], ["app"], ["app"], ["apple"], ["app"] ]



// Output : [null, null, 1, null, 2, null, 1]



// Explanation :

// Trie trie = new Trie()

// trie.insert("apple")

// trie.countWordsEqualTo("apple")  // return 1

// trie.insert("app") 

// trie.countWordsStartingWith("app") // return 2

// trie.erase("apple")

// trie.countWordsStartingWith("app")   // return 1

// Input : ["Trie", "insert", "countWordsEqualTo", "insert", "erase", "countWordsStartingWith"]

// [ [], ["mango"], ["apple"], ["app"], ["app"], ["mango"] ]



// Output : [null, null, 0, null, null, 1]



// Explanation :

// Trie trie = new Trie()

// trie.insert("mango")

// trie.countWordsEqualTo("apple")  // return 0

// trie.insert("app") 

// trie.erase("app")

// trie.countWordsStartingWith("mango") // return 1

// Input : ["Trie", "insert", "insert", "erase", "countWordsEqualTo", "insert", "countWordsStartingWith"]

// [ [], ["abcde"], ["fghij"], ["abcde"], ["abcde"], ["abcde"], ["fgh"] ]

// Output:
// [null, null, null, null, 0, null, 1]
// [null, null, null, null, 0, 0, null]
// [null, null, null, 0, null, null, 0]
// [null, null, null, 0, null, 0, null]

// Submit
// Constraints:
// 1 <= word.length , prefix.length <= 2000
// word and prefix consist only of lowercase English letters.
// At most 3*104 calls in total will be made to insert, countWordsEqualTo , countWordsStartingWith and erase.

// Similar Problems

// Hint 1
// Insertion follows a character-by-character traversal, incrementing both prefix_count for all traversed nodes and word_count at the last character node. Searching for exact words involves checking word_count, while prefix-based searches rely on prefix_count.

// Hint 2
// To efficiently erase a word, the word count is decremented at the last character node, and prefix_count values are reduced along the path. If word_count reaches zero but the prefix is still used by other words, the structure remains intact. However, if no words depend on a node, it can be deleted to free memory.



https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Advanced%20Operations/-LNel_2HA

https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Advanced%20Operations/-c7KZF8oe



https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Advanced%20Operations/-MXAyVPJc

https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Advanced%20Operations/-NyDWrKRM



class Node {
    constructor() {
        /* Array to store links to child nodes,
        each index represents a letter */
        this.links = new Array(26).fill(null);
        /* Counter for number of words
        that end at this node */
        this.cntEndWith = 0;
        /* Counter for number of words
        that have this node as a prefix */
        this.cntPrefix = 0;
    }

    /* Check if the node contains
    a specific key (letter) */
    containsKey(ch) {
        /* Check if the link corresponding
        to the character exists */
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] !== null;
    }

    /* Get the node with a specific
    key (letter) from the Trie */
    get(ch) {
        /* Return the link
        corresponding to the character */
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)];
    }

    /* Insert a new node with a specific
    key (letter) into the Trie */
    put(ch, node) {
        /* Set the link corresponding to
        the character to the provided node */
        this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] = node;
    }

    /* Increment the count of words
    that end at this node */
    increaseEnd() {
        /* Increment the counter */
        this.cntEndWith++;
    }

    /* Increment the count of words
    that have this node as a prefix */
    increasePrefix() {
        /* Increment the counter */
        this.cntPrefix++;
    }

    /* Decrement the count of words
    that end at this node */
    deleteEnd() {
        /* Decrement the counter */
        this.cntEndWith--;
    }

    /* Decrement the count of words
    that have this node as a prefix */
    reducePrefix() {
        /* Decrement the counter */
        this.cntPrefix--;
    }
}

// Trie class
class Trie {
    constructor() {
        /* Constructor to initialize the
        Trie with an empty root node */
        this.root = new Node();
    }

    /* Inserts a word into the Trie
    Time Complexity O(len), where len
    is the length of the word */
    insert(word) {
        /* Start from the root node */
        let node = this.root;
        /* Iterate over each
        character in the word */
        for (let i = 0; i < word.length; i++) {
            if (!node.containsKey(word[i])) {
                /* Create a new node
                for the character */
                node.put(word[i], new Node());
            }
            /* Move to the child node
            corresponding to the character */
            node = node.get(word[i]);
            /* Increment the prefix
            count for the node */
            node.increasePrefix();
        }
        /* Increment the end count
        for the last node of the word */
        node.increaseEnd();
    }

    /* Returns the number of words
    equal to a given word */
    countWordsEqualTo(word) {
        /* Start from the root node */
        let node = this.root;
        /* Iterate over each character in the word */
        for (let i = 0; i < word.length; i++) {
            if (node.containsKey(word[i])) {
                /* Move to the child node
                corresponding to the character */
                node = node.get(word[i]);
            } else {
                /* Return 0 if the
                character is not found */
                return 0;
            }
        }
        /* Return the count of
        words ending at the node */
        return node.cntEndWith;
    }

    /* Returns the number of words
    starting with a given prefix */
    countWordsStartingWith(word) {
        /* Start from the root node */
        let node = this.root;
        /* Iterate over each character in the prefix */
        for (let i = 0; i < word.length; i++) {
            if (node.containsKey(word[i])) {
                /* Move to the child node
                corresponding to the character */
                node = node.get(word[i]);
            } else {
                /* Return 0 if the
                character is not found */
                return 0;
            }
        }
        /* Return the count of
        words with the prefix */
        return node.cntPrefix;
    }

    /* Erases a word from the Trie */
    erase(word) {
        /* Start from the root node */
        let node = this.root;
        /* Iterate over each character in the word */
        for (let i = 0; i < word.length; i++) {
            if (node.containsKey(word[i])) {
                /* Move to the child node
                corresponding to the character */
                node = node.get(word[i]);
                /* Decrement the prefix
                count for the node */
                node.reducePrefix();
            } else {
                /* Return if the
                character is not found */
                return;
            }
        }
        /* Decrement the end count
        for the last node of the word */
        node.deleteEnd();
    }
}

// Testing the Trie class
const trie = new Trie();
trie.insert("apple");
trie.insert("apple");
console.log("Inserting strings 'apple' twice into Trie");
console.log("Count Words Equal to 'apple':", trie.countWordsEqualTo("apple"));
console.log("Count Words Starting With 'app':", trie.countWordsStartingWith("app"));
console.log("Erasing word 'apple' from Trie");
trie.erase("apple");
console.log("Count Words Equal to 'apple':", trie.countWordsEqualTo("apple"));
console.log("Count Words Starting With 'app':", trie.countWordsStartingWith("app"));
console.log("Erasing word 'apple' from Trie");
trie.erase("apple");
console.log("Count Words Starting With 'app':", trie.countWordsStartingWith("app"));



// Complexity Analysis
// Time Complexity: O(N) where N is the length of the word or prefix being processed.
// Each method (inserting a word, counting words equal to a given word, counting words starting with a prefix, and erasing a word) involves traversing the Trie for each character of the input word or prefix.
// Thus, the time complexity is linear relative to the length of the word or prefix being processed.

// Space Complexity: O(N) where N is the total number of characters across all words inserted into the Trie. The space complexity depends on the number of unique words added to the Trie and the average length of these words.