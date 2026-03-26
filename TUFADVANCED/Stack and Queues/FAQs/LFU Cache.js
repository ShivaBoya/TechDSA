// LFU Cache
// 100
// Hard
// Companies
// Hint
// IFQ
// Design and implement a data structure for a Least Frequently Used (LFU) cache.



// Implement the LFUCache class with the following functions:



// LFUCache(int capacity): Initialize the object with the specified capacity.

// int get(int key): Retrieve the value of the key if it exists in the cache; otherwise, return -1.

// void put(int key, int value): Update the value of the key if it is present in the cache, or insert the key if it is not already present. If the cache has reached its capacity, invalidate and remove the least frequently used key before inserting a new item. In case of a tie (i.e., two or more keys with the same frequency), invalidate the least recently used key.



// A use counter is maintained for each key in the cache to determine the least frequently used key. The key with the smallest use counter is considered the least frequently used.



// When a key is first inserted into the cache, its use counter is set to 1 due to the put operation. The use counter for a key in the cache is incremented whenever a get or put operation is called on it.



// Ensure that the functions get and put run in O(1) average time complexity.


// Examples:
// Input:

// ["LFUCache", "put", "put", "get", "put", "get", "get", "put", "get", "get", "get"]

// [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]]

// Output:

// [null, null, null, 1, null, -1, 3, null, -1, 3, 4]

// Explanation:

// // cnt(x) = the use counter for key x

// // cache=[] will show the last used order for tiebreakers (leftmost element is most recent)

// LFUCache lfu = new LFUCache(2);

// lfu.put(1, 1);  // cache=[1,_], cnt(1)=1

// lfu.put(2, 2);  // cache=[2,1], cnt(2)=1, cnt(1)=1

// lfu.get(1);   // return 1

//          // cache=[1,2], cnt(2)=1, cnt(1)=2

// lfu.put(3, 3);  // 2 is the LFU key because cnt(2)=1 is the smallest, invalidate 2.

//          // cache=[3,1], cnt(3)=1, cnt(1)=2

// lfu.get(2);   // return -1 (not found)

// lfu.get(3);   // return 3

//          // cache=[3,1], cnt(3)=2, cnt(1)=2

// lfu.put(4, 4);  // Both 1 and 3 have the same cnt, but 1 is LRU, invalidate 1.

//          // cache=[4,3], cnt(4)=1, cnt(3)=2

// lfu.get(1);   // return -1 (not found)

// lfu.get(3);   // return 3

//          // cache=[3,4], cnt(4)=1, cnt(3)=3

// lfu.get(4);   // return 4

//          // cache=[4,3], cnt(4)=2, cnt(3)=3

// Input:

// ["LFUCache", "put", "put", "put", "put", "put", "get", "get", "get", "get", "get"]

// [[3], [5, 7], [4, 6], [3, 5], [2, 4], [1, 3], [1], [2], [3], [4], [5]]

// Output:

// [null, null, null, null, null, null, 3, 4, 5, -1, -1]

// Explanation:

// // cnt(x) = the use counter for key x

// // cache=[] will show the last used order for tiebreakers (leftmost element is most recent)

// LFUCache lfu = new LFUCache(3);

// lfu.put(5, 7);  // cache=[5], cnt(5)=1

// lfu.put(4, 6);  // cache=[4,5], cnt(4)=1, cnt(5)=1

// lfu.put(3, 5);  // cache=[3,4,5], cnt(3)=1, cnt(4)=1, cnt(5)=1

// lfu.put(2, 4);  // 5 is the LFU key because cnt(5)=1 is the smallest, invalidate 5.

//          // cache=[2,3,4], cnt(2)=1, cnt(3)=1, cnt(4)=1

// lfu.put(1, 3);  // 4 is the LFU key because cnt(4)=1 is the smallest, invalidate 4.

//          // cache=[1,2,3], cnt(1)=1, cnt(2)=1, cnt(3)=1

// lfu.get(1);   // return 3

//          // cache=[1,2,3], cnt(1)=2, cnt(2)=1, cnt(3)=1

// lfu.get(2);   // return 4

//          // cache=[2,1,3], cnt(1)=2, cnt(2)=2, cnt(3)=1

// lfu.get(3);   // return 5

//          // cache=[3,2,1], cnt(1)=2, cnt(2)=2, cnt(3)=2

// lfu.get(4);   // return -1 (not found)

// lfu.get(5);   // return -1 (not found)

// Input:

// ["LFUCache", "put", "get", "put", "get", "get"]

// [[1], [1, 10], [1], [2, 20], [1], [2]]

// Output:
// [null, null, 10, null, 20, 20]
// [null, null, 10, null, -1, 20]
// [null, null, 10, null, -1, -1]
// [null, null, -1, null, 10, 20]

// Submit
// Constraints:
// 1 <= capacity <= 103
// 0 <= key <= 104
// 0 <= value <= 105
// At most 105 calls will be made to get and put.

// Similar Problems

// Hint 1
// A brute-force approach would iterate over all keys to find the least frequently used key, leading to O(n) time complexity, which is inefficient.

// Hint 2
// Key-Value HashMap (cache) → Stores {key: (value, frequency)}. Frequency-List HashMap (freq_map) → Stores {frequency: OrderedDict(keys)}. Maintains order of access (LRU behavior) within the same frequency. A variable min_freq → Tracks the smallest frequency in freq_map (to identify LFU keys in O(1)).

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/LFU%20Cache/1.png-Y7W_TvdO
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/LFU%20Cache/2.png-Jt__dL4K
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/LFU%20Cache/3.png-KsjPJrc_
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/LFU%20Cache/4.png-ISjNFGEP
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/LFU%20Cache/5.png-5yjUwlMl

/* To implement a node in doubly linked 
list that will store data items */
class Node {
   constructor(_key, _value) {
       this.key = _key;
       this.value = _value;
       this.cnt = 1;
       this.next = null;
       this.prev = null;
   }
}

// To implement the doubly linked list
class List {
   constructor() {
       this.size = 0; // Size 
       this.head = new Node(0, 0); // Dummy head
       this.tail = new Node(0, 0); // Dummy tail
       this.head.next = this.tail;
       this.tail.prev = this.head;
   }
   
   // Function to add node in front 
   addFront(node) {
       let temp = this.head.next;
       node.next = temp;
       node.prev = this.head;
       this.head.next = node;
       temp.prev = node;
       this.size++;
   }
   
   // Function to remove node from the list
   removeNode(delnode) {
       let prevNode = delnode.prev;
       let nextNode = delnode.next;
       prevNode.next = nextNode;
       nextNode.prev = prevNode;
       this.size--;
   }
}

// Class to implement LFU cache
class LFUCache {
   constructor(capacity) {
       // Set the capacity
       this.maxSizeCache = capacity;
       this.minFreq = 0; // Set minimum frequency
       this.curSize = 0; // Set current frequency
       
       // Hashmap to store the key-nodes pairs
       this.keyNode = new Map(); 
       
       /* Hashmap to maintain the lists 
       having different frequencies */
       this.freqListMap = new Map(); 
   }
   
   // Method to update frequency of data-items
   updateFreqListMap(node) {
       // Remove from Hashmap
       this.keyNode.delete(node.key);
       
       // Update the frequency list hashmap
       this.freqListMap.get(node.cnt).removeNode(node);
       
       // If node was the last node having its frequency
       if (node.cnt === this.minFreq && 
           this.freqListMap.get(node.cnt).size === 0) {
           // Update the minimum frequency
           this.minFreq++;
       }
       
       // Creating a dummy list for next higher frequency
       let nextHigherFreqList = new List();
       
       // If the next higher frequency list already exists
       if (this.freqListMap.has(node.cnt + 1)) {
           
           // Update pointer to already existing list
           nextHigherFreqList = 
               this.freqListMap.get(node.cnt + 1);
       }
       
       // Increment the count of data-item
       node.cnt += 1;
       
       // Add the node in front of higher frequency list
       nextHigherFreqList.addFront(node);
       
       // Update the frequency list map
       this.freqListMap.set(node.cnt, nextHigherFreqList);
       this.keyNode.set(node.key, node);
   }
   
   // Method to get the value of key from LFU cache
   get(key) {
       // Return the value if key exists
       if (this.keyNode.has(key)) {
           let node = this.keyNode.get(key); // Get the node
           let val = node.value; // Get the value
           this.updateFreqListMap(node); // Update the frequency
           // Return the value
           return val;
       }
       // Return -1 if key is not found
       return -1;
   }
   
   put(key, value) {
       /* If the size of Cache is 0, 
       no data-items can be inserted */
       if (this.maxSizeCache === 0) {
           return;
       }
       
       // If key already exists
       if (this.keyNode.has(key)) {
           let node = this.keyNode.get(key); // Get the node
           node.value = value; // Update the value
           this.updateFreqListMap(node); // Update the frequency
       } else {
           // If cache limit is reached
           if (this.curSize === this.maxSizeCache) {
               // Remove the least frequently used data-item
               let list = this.freqListMap.get(this.minFreq);
               this.keyNode.delete(list.tail.prev.key);
               // Update the frequency map
               this.freqListMap.get(this.minFreq).removeNode(list.tail.prev);
               this.curSize--; // Decrement the current size of cache
           }
           this.curSize++; // Increment the current cache size
           this.minFreq = 1; // Adding new value to the cache, set its frequency to 1
           
           // Create a dummy list
           let listFreq = new List();
           
           // If the list already exists
           if (this.freqListMap.has(this.minFreq)) {
               // Update the pointer to already present list
               listFreq = this.freqListMap.get(this.minFreq);
           }
           
           // Create the node to store data-item
           let node = new Node(key, value);
           
           // Add the node to dummy list
           listFreq.addFront(node);
           
           // Add the node to Hashmap
           this.keyNode.set(key, node);
           
           // Update the frequency list map
           this.freqListMap.set(this.minFreq, listFreq);
       }
   }
}

// LFU Cache
const cache = new LFUCache(2);

// Queries
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1) + " ");
cache.put(3, 3);
console.log(cache.get(2) + " ");
console.log(cache.get(3) + " ");
cache.put(4, 4);
console.log(cache.get(1) + " ");
console.log(cache.get(3) + " ");
console.log(cache.get(4) + " ");



// Complexity Analysis:
// Time Complexity: O(N) (where N is the number of queries on the LFU cache)
// Each get and put method takes an average of constant time making the overall complexity as O(N).

// Space Complexity: O(cap) (where cap is the capacity of LFU cache defined)
// At maximum the cache can store the numbers of data-items equal to its capacity taking O(cap) space.