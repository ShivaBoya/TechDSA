// Implement stack using Linkedlist
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement a Last-In-First-Out (LIFO) stack using a singly linked list. The implemented stack should support the following operations: push, pop, top, and isEmpty.



// Implement the LinkedListStack class:



// void push(int x): Pushes element x onto the stack.

// int pop(): Removes and returns the top element of the stack.

// int top(): Returns the top element of the stack without removing it.

// boolean isEmpty(): Returns true if the stack is empty, false otherwise.


// Examples:
// Input:

// ["LinkedListStack", "push", "push", "pop", "top", "isEmpty"]

// [[], [3], [7], [], [], []]



// Output: [null, null, null, 7, 3, false]

// Explanation:

// LinkedListStack stack = new LinkedListStack();

// stack.push(3);

// stack.push(7);

// stack.pop(); // returns 7

// stack.top(); // returns 3

// stack.isEmpty(); // returns false

// Input:

// ["LinkedListStack", "isEmpty"]

// [[]]



// Output: [null, true]

// Explanation:

// LinkedListStack stack = new LinkedListStack();

// stack.isEmpty(); // returns true

// Input:

// ["LinkedListStack", "push", "pop", "isEmpty"]

// [[], [2], [], []]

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
// "A brute-force approach would use: An array-based stack (O(1) time, O(n) space), but resizing operations make it inefficient."

// Hint 2
// "Use a singly linked list where: Each node stores a value and a pointer to the next node. The top of the stack is represented by the head of the list."

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20stack%20using%20Linkedlist/1.png-yLWzEjSi
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20stack%20using%20Linkedlist/2.png-VlojtLtu



// Node structure
class Node {
    constructor(d) {
        this.val = d;
        this.next = null;
    }
}

// Structure to represent stack
class LinkedListStack {
    constructor() {
        this.head = null; // Top of Stack
        this.size = 0; // Size
    }

    // Method to push an element onto the stack
    push(x) {
        // Creating a node
        const element = new Node(x);
        
        element.next = this.head; // Updating the pointers
        this.head = element; // Updating the top
        
        // Increment size by 1
        this.size++;
    }

    // Method to pop an element from the stack
    pop() {
        // If the stack is empty
        if (this.head === null) {
            return -1; // Pop operation cannot be performed
        }
        
        const value = this.head.val; // Get the top value
        const temp = this.head; // Store the top temporarily
        this.head = this.head.next; // Update top to next node
        this.size--; // Decrement size
        
        return value; // Return data
    }

    // Method to get the top element of the stack
    top() {
        // If the stack is empty
        if (this.head === null) {
            return -1; // Top element cannot be accessed
        }
        
        return this.head.val; // Return the top
    }

    // Method to check if the stack is empty
    isEmpty() {
        return (this.size === 0);
    }
}

// Creating a stack
const st = new LinkedListStack();

// List of commands
const commands = ["LinkedListStack", "push", "push", 
                  "pop", "top", "isEmpty"];
// List of inputs
const inputs = [[], [3], [7], [], [], []];

for (let i = 0; i < commands.length; ++i) {
    if (commands[i] === "push") {
        st.push(inputs[i][0]);
        console.log("null");
    } else if (commands[i] === "pop") {
        console.log(st.pop());
    } else if (commands[i] === "top") {
        console.log(st.top());
    } else if (commands[i] === "isEmpty") {
        console.log(st.isEmpty() ? "true" : "false");
    } else if (commands[i] === "LinkedListStack") {
        console.log("null");
    }
}




// Complexity Analysis
// Time Complexity: O(1) for push, pop, size,isEmpty, peek operations.

// Space Complexity: O(N) because the stack requires space proportional to the number of elements it stores.