// Implement Stack using Queue
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement a Last-In-First-Out (LIFO) stack using a single queue. The implemented stack should support the following operations: push, pop, top, and isEmpty.



// Implement the QueueStack class:



// void push(int x): Pushes element x onto the stack.

// int pop(): Removes and returns the top element of the stack.

// int top(): Returns the top element of the stack without removing it.

// boolean isEmpty(): Returns true if the stack is empty, false otherwise.


// Examples:
// Input:

// ["QueueStack", "push", "push", "pop", "top", "isEmpty"]

// [[], [4], [8], [], [], []]

// Output: [null, null, null, 8, 4, false]

// Explanation:

// QueueStack stack = new QueueStack();

// stack.push(4);

// stack.push(8);

// stack.pop(); // returns 8

// stack.top(); // returns 4

// stack.isEmpty(); // returns false

// Input:

// ["QueueStack", "isEmpty"]

// [[]]

// Output:[null, true]

// Explanation:

//  QueueStack stack = new QueueStack();

// stack.isEmpty(); // returns true

// Input:

// ["QueueStack", "push", "pop", "isEmpty"]

// [[], [6], [], []]

// Output:
// [null, null, 1, 1]
// [null, null, 1, true]
// [null, null, 1, false]
// [null, null, 6, true]

// Submit
// Constraints:
// 1 <= numbers of calls made <= 100
// 1 <= x <= 100

// Similar Problems

// Hint 1
// To implement a stack using a single queue, we need to reverse the order of elements within the queue after each push() operation.

// Hint 2
// After inserting a new element, rotate the queue so that the newest element moves to the front.


https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/1.png-MjPGmnN1
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/2.png-ivjs3w6I
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/3.png-nR39uBf8
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/4.png--9ROz6Zr
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/5.png--hgAUriV
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/6.png-_tVYGPr7
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/7.png-2kw8L4i4
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Queue/8.png-HUDmMnvq


// Stack implementation using Queue
class QueueStack {
    constructor() {
        // Queue
        this.q = [];
    }

    // Method to push element in the stack
    push(x) {
        // Get size
        let s = this.q.length;
        // Add element
        this.q.push(x);

        // Move elements before new element to back
        for (let i = 0; i < s; i++) {
            this.q.push(this.q.shift());
        }
    }

    // Method to pop element from stack
    pop() {
        // Get front element
        let n = this.q[0];
        // Remove front element
        this.q.shift();
        // Return removed element
        return n;
    }

    // Method to return the top of stack
    top() {
        // Return front element
        return this.q[0];
    }

    // Method to check if the stack is empty
    isEmpty() {
        return this.q.length === 0;
    }
}

const st = new QueueStack();

// List of commands
const commands = ["QueueStack", "push", "push", "pop", "top", "isEmpty"];
const inputs = [[], [4], [8], [], [], []];

for (let i = 0; i < commands.length; ++i) {
    switch (commands[i]) {
        case "push":
            st.push(inputs[i][0]);
            console.log("null ");
            break;
        case "pop":
            console.log(st.pop() + " ");
            break;
        case "top":
            console.log(st.top() + " ");
            break;
        case "isEmpty":
            console.log(st.isEmpty() ? "true " : "false ");
            break;
        case "QueueStack":
            console.log("null ");
            break;
    }
}



// Complexity Analysis:
// Time Complexity:
// Push operation: O(n) (where n is the number of elements in the queue at that time) because every time an element is pushed, all the elements in the queue are popped from front and pushed in the back again.
// Pop operation: O(1) as constant operations are performed.
// Top operation: O(1) as constant operations are performed.
// IsEmpty operation: O(1) as constant operations are performed.


// Space Complexity: O(k) for storing k elements in the queue.