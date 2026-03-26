// Implement queue using Linkedlist
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement a First-In-First-Out (FIFO) queue using a singly linked list. The implemented queue should support the following operations: push, pop, peek, and isEmpty.



// Implement the LinkedListQueue class:



// void push(int x): Adds element x to the end of the queue.

// int pop(): Removes and returns the front element of the queue.

// int peek(): Returns the front element of the queue without removing it.

// boolean isEmpty(): Returns true if the queue is empty, false otherwise.


// Examples:
// Input:

// ["LinkedListQueue", "push", "push", "peek", "pop", "isEmpty"]

// [[], [3], [7], [], [], []]

// Output:[null, null, null, 3, 3, false]

// Explanation:

// LinkedListQueue queue = new LinkedListQueue();

// queue.push(3);

// queue.push(7);

// queue.peek(); // returns 3

// queue.pop(); // returns 3

// queue.isEmpty(); // returns false

// Input:

// ["LinkedListQueue", "push", "pop", "isEmpty"]

// [[], [2], [], []]

// Output: [null, null, 2, true]

// Explanation:

// LinkedListQueue queue = new LinkedListQueue();

// queue.push(2);

// queue.pop(); // returns 2

// queue.isEmpty(); // returns true

// Input:["LinkedListQueue", "isEmpty"]

// [[]]

// Output:
// [null, null, true, true]
// [null, null, 2, false]
// [null, true]
// [null, null, 2, true]

// Submit
// Constraints:
// 1 <= numbers of calls made <= 100
// 1 <= x <= 100

// Similar Problems

// Hint 1
// Maintain two pointers: Front Pointer: Points to the first node, allowing quick removal. Rear Pointer: Points to the last node, allowing quick insertion.

// Hint 2
// After the last element is dequeued, reset the rear pointer to None to avoid dangling references. When inserting the first element, both front and rear should point to it.

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20queue%20using%20Linkedlist/1.png-qe700SK3
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20queue%20using%20Linkedlist/2.png-bUUTgOqR






// Node structure
class Node {
    constructor(d) {
        this.val = d;
        this.next = null;
    }
}

// Structure to represent queue
class LinkedListQueue {
    constructor() {
        this.start = this.end = null; // Start and End of the queue
        this.size = 0; // Size of the queue
    }

    // Method to push an element in the queue
    push(x) {
        // Creating a node
        const element = new Node(x);
        
        // If it is the first element being pushed
        if (this.start === null) {
            // Initialize the pointers
            this.start = this.end = element;
        } else {
            this.end.next = element; // Updating the pointers
            this.end = element; // Updating the end
        }
        
        // Increment size by 1
        this.size++;
    }

    // Method to pop an element from the queue
    pop() {
        // If the queue is empty
        if (this.start === null) {
            return -1; // Pop operation cannot be performed
        }
        
        const value = this.start.val; // Get the front value
        const temp = this.start; // Store the front temporarily
        this.start = this.start.next; // Update front to next node
        this.size--; // Decrement size
        
        return value; // Return data
    }

    // Method to get the front element in the queue
    peek() {
        // If the queue is empty
        if (this.start === null) {
            return -1; // Front element cannot be accessed
        }
        
        return this.start.val; // Return the front
    }

    // Method to check if the queue is empty
    isEmpty() {
        return this.size === 0;
    }
}

// Creating a queue
const q = new LinkedListQueue();

// List of commands
const commands = ["LinkedListQueue", "push", "push", 
                  "peek", "pop", "isEmpty"];
// List of inputs
const inputs = [[], [3], [7], [], [], []];

for (let i = 0; i < commands.length; ++i) {
    if (commands[i] === "push") {
        q.push(inputs[i][0]);
        console.log("null");
    } else if (commands[i] === "pop") {
        console.log(q.pop());
    } else if (commands[i] === "peek") {
        console.log(q.peek());
    } else if (commands[i] === "isEmpty") {
        console.log(q.isEmpty() ? "true" : "false");
    } else if (commands[i] === "LinkedListQueue") {
        console.log("null");
    }
}




// Complexity Analysis
// Time Complexity: O(1) because the time complexity for the push, pop, peek, size, and isEmpty operations is O(1).

// Space Complexity: O(N) where N is the number of elements of the stack.