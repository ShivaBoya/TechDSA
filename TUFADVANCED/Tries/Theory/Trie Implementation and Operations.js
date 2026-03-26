// Trie Implementation and Operations
// 100
// Hard
// Companies
// Hint
// IFQ
// Implement the Trie class:

// Trie(): Initializes the trie object.
// void insert (String word): Inserts the string word into the trie.
// boolean search (String word): Returns true if the string word is in the trie (i.e., was inserted before), and false otherwise.
// boolean startsWith (String prefix): Returns true if there is a previously inserted string word that has the prefix prefix, and false otherwise.

// Examples:
// Input : ["Trie", "insert", "search", "search", "startsWith", "insert", "search"]

// [ [] , ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"] ]



// Output : [null, null, true, false, true, null, true]



// Explanation :

// Trie trie = new Trie()

// trie.insert("apple")

// trie.search("apple")  // return True

// trie.search("app")   // return False

// trie.startsWith("app") // return True

// trie.insert("app")

// trie.search("app")   // return True

// Input : ["Trie" , "insert" , "insert" , "starsWith" , "search" ]

// [ [] , "takeu" , "banana" , "bana" , "takeu" ]



// Output : [null, null, null, true, true]



// Explanation :

// Trie trie = new Trie()

// trie.insert("takeu")

// trie.insert("banana")

// trie.startsWith("bana") // return True

// trie.search("takeu")   // return True

// Input : ["Trie" , "insert" , "insert" , "starsWith" , "search" ]

// [ [] , "caterpiller" , "cat" , "cat" , "cat" ]

// Output:
// [null, null, null, false, true]
// [null, null, null, false, false]
// [null, null, null, true, false]
// [null, null, null, true, true]

// Submit
// Constraints:
// 1 <= word.length , prefix.length <= 2000
// word and prefix consist only of lowercase English letters.
// At most 3*104 calls in total will be made to insert, search and startsWith.

// Similar Problems

// Hint 1
// Insertion is performed character by character, ensuring that each character has an associated node. If a character does not exist in the current node’s children, a new node is created. Traversal continues until the entire word is inserted. Searching follows a similar traversal approach, checking if each character exists along the path and verifying if the terminal node is reached.

// Hint 2
// The startsWith function is slightly different, as it only checks if a given prefix exists without requiring it to be a full word. This is useful for autocomplete and dictionary applications. A well-optimized Trie provides fast lookup and insertion, outperforming hash-based methods when handling large dictionaries with shared prefixes.

https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Operations/-dfZ4RA5S
https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Operations/-vWMe-N4m
https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Operations/-FIZtE1kN
https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Operations/-dNmZEquc


https://static.takeuforward.org/premium/Tries/Theory/Trie%20Implementation%20and%20Operations/-G3AnOSt0

// Node Structure for Trie
class Node {
    constructor() {
        /* Array to store links to child nodes,
        each index represents a letter */
        this.links = new Array(26).fill(null);

        /* Flag indicating if 
        the node marks the end 
        of a word */
        this.flag = false;
    }

    /* Check if the node contains
    a specific key (letter) */
    containsKey(ch) {
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] !== null;
    }

    /* Insert a new node with a specific
    key (letter) into the Trie */
    put(ch, node) {
        this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)] = node;
    }

    /* Get the node with a specific
    key (letter) from the Trie */
    get(ch) {
        return this.links[ch.charCodeAt(0) - 'a'.charCodeAt(0)];
    }

    /* Set the current node
    as the end of a word */
    setEnd() {
        this.flag = true;
    }

    /* Check if the 
    current node marks 
    the end of a word */
    isEnd() {
        return this.flag;
    }
}

// Trie class
class Trie {
    /* Constructor to 
    initialize the
    Trie with an 
    empty root node */
    constructor() {
        this.root = new Node();
    }

    /* Inserts a word into the Trie
    Time Complexity O(len), where len
    is the length of the word */
    insert(word) {
        let node = this.root;
        for (let ch of word) {
            if (!node.containsKey(ch)) {
                /* Create a new node for
                the letter if not present */
                node.put(ch, new Node());
            }
            // Move to the next node
            node = node.get(ch);
        }
        // Mark the end of the word
        node.setEnd();
    }

    /* Returns if the word
    is in the trie */
    search(word) {
        let node = this.root;
        for (let ch of word) {
            if (!node.containsKey(ch)) {
                /* If a letter is 
                not found, the word 
                is not in the Trie */
                return false;
            }
            // Move to the next node
            node = node.get(ch);
        }
        /* Check if the last node
        marks the end of a word */
        return node.isEnd();
    }

    /* Returns if there is any word in the
    trie that starts with the given prefix */
    startsWith(prefix) {
        let node = this.root;
        for (let ch of prefix) {
            if (!node.containsKey(ch)) {
                /* If a letter is not 
                found, there is
                no word with the 
                given prefix */
                return false;
            }
            // Move to the next node
            node = node.get(ch);
        }
        // Prefix Found
        return true;
    }
}

// Driver Code
const trie = new Trie();
const operations = ["Trie", "insert", "search", "search", "startsWith", "insert", "search"];
const argumentsList = [[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]];

const output = [];
for (let i = 0; i < operations.length; i++) {
    if (operations[i] === "Trie") {
        output.push("null");
    } else if (operations[i] === "insert") {
        trie.insert(argumentsList[i][0]);
        output.push("null");
    } else if (operations[i] === "search") {
        output.push(trie.search(argumentsList[i][0]) ? "true" : "false");
    } else if (operations[i] === "startsWith") {
        output.push(trie.startsWith(argumentsList[i][0]) ? "true" : "false");
    }
}

for (let res of output) {
    console.log(res);
}


// Complexity Analysis
// Time Complexity:
// Insertion: O(N), where N is the length of the word being inserted. This is because we need to go through each letter of the word to either find its corresponding node or create a new node as needed.
// Search: O(N), where N is the length of the word being searched for. During a Trie search, we traverse each letter of the word starting from the root, checking if the current node has a child node at the position of the next letter. This continues until we either reach the end of the word or find a missing letter node.
// Prefix Search: O(N), where N is the length of the prefix being searched for. Just like in word search, we go through each letter of the prefix to find its corresponding node.


// Space Complexity: O(N) where N is the total number of characters across all unique words inserted into the Trie. For each character in a word, a new node might need to be created, resulting in space usage that is proportional to the total number of characters.