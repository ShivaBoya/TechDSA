// LRU Cache
// 100
// Medium
// Companies
// Hint
// IFQ
// Design a data structure that follows the constraints of Least Recently Used (LRU) cache.



// Implement the LRUCache class:



// LRUCache(int capacity): We need to initialize the LRU cache with positive size capacity.

// int get(int key): Returns the value of the key if the key exists, otherwise return -1.

// void put(int key,int value): Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.



// The functions get and put must each run in O(1) average time complexity.


// Examples:
// Input:

//  ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]

//  [ [2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4] ]

// Output:

//  [null, null, null, 1, null, -1, null, -1, 3, 4]

// Explanation:

// LRUCache lRUCache = new LRUCache(2);

// lRUCache.put(1, 1); // cache is {1=1}

// lRUCache.put(2, 2); // cache is {1=1, 2=2}

// lRUCache.get(1);  // return 1

// lRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}

// lRUCache.get(2);  // returns -1 (not found)

// lRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}

// lRUCache.get(1);  // return -1 (not found)

// lRUCache.get(3);  // return 3

// lRUCache.get(4);  // return 4

// Input:

// ["LRUCache", "put", "put", "get", "put", "get", "put", "get"]

// [[1], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [3]]

// Output:

// [null, null, null, -1, null, -1, null, -1]

// Explanation:

// LRUCache lRUCache = new LRUCache(1);

// lRUCache.put(1, 1); // cache is {1=1}

// lRUCache.put(2, 2); // evicts key 1, cache is {2=2}

// lRUCache.get(1);  // returns -1 (not found)

// lRUCache.put(3, 3); // evicts key 2, cache is {3=3}

// lRUCache.get(2);  // returns -1 (not found)

// lRUCache.put(4, 4); // evicts key 3, cache is {4=4}

// lRUCache.get(3);  // returns -1 (not found)

// Input:

// ["LRUCache", "put", "put", "get", "put", "put", "get", "get"]

// [[2], [1, 1], [2, 2], [1], [3, 3], [4, 4], [2], [4]]

// Output:
// [null, null, null, 1, null, null, -1, 4]
// [null, null, null, 1, null, null, 1, 4]
// [null, null, null, 1, null, null, -1, -1]
// [null, null, null, -1, null, null, -1, 4]

// Submit
// Constraints:
// 1 <= capacity <= 1000
// 0 <= key <= 104
// 0 <= value <= 105
// At most 105 calls will be made to get and put.

// Similar Problems

// Hint 1
// A brute-force approach would involve a list or an array, but searching for a key or maintaining usage order requires O(n) complexity.

// Hint 2
// HashMap (key -> Node) for O(1) lookups. Doubly Linked List to track the most recently used (MRU) and least recently used (LRU) elements. head (MRU) → most recently accessed item. tail (LRU) → least recently used item (to be removed when the cache exceeds capacity).

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/LRU%20Cache/illustration-rXkj2Xye

// Class to implement Nodes of a doubly linked list
class Node {
    constructor(key = -1, val = -1) {
        this.key = key;
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

// Class implementing LRU cache
class LRUCache {
    constructor(capacity) {
        this.mpp = new Map(); // Map data structure
        this.cap = capacity; // Capacity
        this.head = new Node(); // Dummy head pointer
        this.tail = new Node(); // Dummy tail pointer

        // Make the connections
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    // Private method to delete node from doubly linked list
    deleteNode(node) {
        // Get the previous and next pointers
        const prevNode = node.prev;
        const nextNode = node.next;

        // Remove pointers to node
        prevNode.next = nextNode;
        nextNode.prev = prevNode;
    }

    // Private method to insert node after head
    insertAfterHead(node) {
        const nextNode = this.head.next;
        this.head.next = node;
        nextNode.prev = node;
        node.prev = this.head;
        node.next = nextNode;
    }

    // Method to get the key from cache
    get(key_) {
        // Return -1 if it is not present in cache
        if (!this.mpp.has(key_)) {
            return -1;
        }

        const node = this.mpp.get(key_); // Get the node
        const val = node.val; // Get the value

        // Delete the node
        this.deleteNode(node);
        // Insert this node to front as it was recently used
        this.insertAfterHead(node);

        // Return the stored value
        return val;
    }

    // Method to update value if key exists, otherwise insert the key-value pair
    put(key_, value) {
        // Update the value if key is already present
        if (this.mpp.has(key_)) {
            const node = this.mpp.get(key_);
            node.val = value;

            // Delete the node
            this.deleteNode(node);
            // Insert this node to front as it was recently used
            this.insertAfterHead(node);

            return;
        }

        // Check if the capacity limit has reached
        if (this.mpp.size === this.cap) {
            // Get the least recently used node
            const node = this.tail.prev;

            // Delete node from map
            this.mpp.delete(node.key);

            // Delete node from doubly linked list
            this.deleteNode(node);
        }

        // Create a new node
        const newNode = new Node(key_, value);

        // Insert it in map
        this.mpp.set(key_, newNode);

        // Insert in doubly linked list
        this.insertAfterHead(newNode);
    }
}

// LRU Cache
const cache = new LRUCache(2);

// Queries
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1) + " ");
cache.put(3, 3);
console.log(cache.get(2) + " ");
cache.put(4, 4);
console.log(cache.get(1) + " ");
console.log(cache.get(3) + " ");
console.log(cache.get(4) + " ");




// Complexity Analysis:
// Time Complexity: O(N) (where N is the number of queries)
// Since the Put and Get method takes an average of constant time, the overall complexity to process all the queries is O(N) time.

// Space Complexity: O(cap) (where cap is the capacity of the LRU cache)
// Since the doubly linked list can store at most of the capacity number of key-value pairs, this takes O(cap) space.