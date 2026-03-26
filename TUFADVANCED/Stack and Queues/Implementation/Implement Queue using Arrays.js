// Implement Queue using Arrays
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement a First-In-First-Out (FIFO) queue using an array. The implemented queue should support the following operations: push, dequeue, pop, and isEmpty.



// Implement the ArrayQueue class:



// void push(int x): Adds element x to the end of the queue.

// int pop(): Removes and returns the front element of the queue.

// int peek(): Returns the front element of the queue without removing it.

// boolean isEmpty(): Returns true if the queue is empty, false otherwise.


// Examples:
// Input:

// ["ArrayQueue", "push", "push", "peek", "pop", "isEmpty"]

// [[], [5], [10], [], [], []]

// Output: [null, null, null, 5, 5, false]

// Explanation:

// ArrayQueue queue = new ArrayQueue();

// queue.push(5);

// queue.push(10);

// queue.peek(); // returns 5

// queue.pop(); // returns 5

// queue.isEmpty(); // returns false

// Input:

// ["ArrayQueue", "isEmpty"]

// [[]]

// Output:[null, true]

// Explanation:

// ArrayQueue queue = new ArrayQueue();

// queue.isEmpty(); // returns true

// Input:

// ["ArrayQueue", "push", "pop", "isEmpty"]

// [[], [1], [], []]

// Output:
// [null, null, 1, 1]
// [null, null, 1, true]
// [null, null, 1, false]
// [null, null, 0, true]

// Submit
// Constraints:
// 1 <= numbers of calls made <= 100
// 1 <= x <= 100

// Similar Problems

// Hint 1
// Think of it as a line at a checkout counter where the first person in line gets served first.









// Class implementing Queue using Arrays
class ArrayQueue {
    // Constructor
    constructor() {
        // Array to store queue elements
        this.arr = new Array(10);
        // Indices for start and end of the queue
        this.start = -1;
        this.end = -1;
        // Current size and maximum size of the queue
        this.currSize = 0;
        this.maxSize = 10;
    }

    // Method to push an element into the queue
    push(x) {
        // Check if the queue is full
        if (this.currSize === this.maxSize) {
            console.log("Queue is full\nExiting...");
            process.exit(1);
        }

        // If the queue is empty, initialize start and end
        if (this.end === -1) {
            this.start = 0;
            this.end = 0;
        } 
        else {
            // Circular increment of end
            this.end = (this.end + 1) % this.maxSize;
        }

        this.arr[this.end] = x;
        this.currSize++;
    }

    // Method to pop an element from the queue
    pop() {
        // Check if the queue is empty
        if (this.start === -1) {
            console.log("Queue Empty\nExiting...");
            process.exit(1);
        }
        let popped = this.arr[this.start];

        // If the queue has only one element, reset start and end
        if (this.currSize === 1) {
            this.start = -1;
            this.end = -1;
        } 
        else {
            // Circular increment of start
            this.start = (this.start + 1) % this.maxSize;
        }

        this.currSize--;
        return popped;
    }

    // Method to get the front element of the queue
    peek() {
        // Check if the queue is empty
        if (this.start === -1) {
            console.log("Queue is Empty");
            process.exit(1);
        }
        return this.arr[this.start];
    }

    // Method to determine whether the queue is empty
    isEmpty() {
        return this.currSize === 0;
    }
}

const queue = new ArrayQueue();
const commands = ["ArrayQueue", "push", "push", "peek", "pop", "isEmpty"];
const inputs = [[], [5], [10], [], [], []];

for (let i = 0; i < commands.length; ++i) {
    if (commands[i] === "push") {
        queue.push(inputs[i][0]);
        console.log("null ");
    } else if (commands[i] === "pop") {
        console.log(queue.pop() + " ");
    } else if (commands[i] === "peek") {
        console.log(queue.peek() + " ");
    } else if (commands[i] === "isEmpty") {
        console.log(queue.isEmpty() ? "true " : "false ");
    } else if (commands[i] === "ArrayQueue") {
        console.log("null ");
    }
}



// Complexity Analysis:
// Time Complexity: O(1) as all individual queue operations are taking constant time.

// Space Complexity: O(1) as the implementation