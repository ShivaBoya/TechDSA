// Implement Queue using Stack
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement a First-In-First-Out (FIFO) queue using a single stack. The implemented queue should support the following operations: push, pop, peek, and isEmpty.



// Implement the StackQueue class:



// void push(int x): Adds element x to the end of the queue.

// int pop(): Removes and returns the front element of the queue.

// int peek(): Returns the front element of the queue without removing it.

// boolean isEmpty(): Returns true if the queue is empty, false otherwise.


// Examples:
// Input:

// ["StackQueue", "push", "push", "pop", "peek", "isEmpty"]

// [[], [4], [8], [], [], []]

// Output:[null, null, null, 4, 8, false]

// Explanation:

// StackQueue queue = new StackQueue();

// queue.push(4);

// queue.push(8);

// queue.pop(); // returns 4

// queue.peek(); // returns 8

// queue.isEmpty(); // returns false

// Input:

// ["StackQueue", "isEmpty"]

// [[]]

// Output: [null, true]

// Explanation:

// StackQueue queue = new StackQueue();

// queue.isEmpty(); // returns true

// Input:

// ["StackQueue", "push", "pop", "isEmpty"]

// [[], [6], [], []]

// Output:
// [null, null, 6, true]
// [null, null, 6, false]
// [null, null, true, true]
// [null, true , 6, true]

// Submit
// Constraints:
// 1 <= numbers of calls made <= 100
// 1 <= x <= 100

// Similar Problems

// Hint 1
// To implement a queue using a single stack, we need to reverse the order when dequeuing elements.

// Hint 2
// "Calling pop() or peek() on an empty queue should raise an appropriate exception. Ensure isEmpty() accurately reflects whether the queue has elements."




//Solution 1

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/1.png-b7D2tO5l
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/2.png-I5ATagrg
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/3.png-8vrQCbjW
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/4.png-OXPxfqBm
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/5.png-u_Zg0bmU
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/6.png-ARstYJ_z
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/7.png-isddHpbE
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/8.png-MYJ97oJP






class StackQueue {
    constructor() {
        // Constructor
        this.st1 = [];
        this.st2 = [];
    }

    // Method to push elements in the queue
    push(x) {
        /* Pop out elements from the first stack 
        and push on top of the second stack */
        while (this.st1.length) {
            this.st2.push(this.st1.pop());
        }

        // Insert the desired element
        this.st1.push(x);

        /* Pop out elements from the second stack 
        and push back on top of the first stack */
        while (this.st2.length) {
            this.st1.push(this.st2.pop());
        }
    }

    // Method to pop element from the queue
    pop() {
        // Edge case
        if (!this.st1.length) {
            console.log("Stack is empty");
            return -1; // Representing empty stack
        }

        // Get the top element
        return this.st1.pop(); // Perform the pop operation
    }

    // Method to get the front element from the queue 
    peek() {
        // Edge case
        if (!this.st1.length) {
            console.log("Stack is empty");
            return -1; // Representing empty stack
        }

        // Return the top element
        return this.st1[this.st1.length - 1];
    }

    // Method to find whether the queue is empty
    isEmpty() {
        return this.st1.length === 0;
    }
}

const q = new StackQueue();

// List of commands
const commands = ["StackQueue", "push", "push", "pop", "peek", "isEmpty"];
// List of inputs
const inputs = [[], [4], [8], [], [], []];

for (let i = 0; i < commands.length; i++) {
    if (commands[i] === "push") {
        q.push(inputs[i][0]);
        console.log("null");
    } else if (commands[i] === "pop") {
        console.log(q.pop());
    } else if (commands[i] === "peek") {
        console.log(q.peek());
    } else if (commands[i] === "isEmpty") {
        console.log(q.isEmpty() ? "true" : "false");
    } else if (commands[i] === "StackQueue") {
        console.log("null");
    }
}



// Complexity Analysis:
// Time Complexity: O(N) where N is the number of elements.

// Space Complexity: O(2N) because, in the worst case, both the input and output stacks can each hold up to N elements, totalling 2N elements. Here N is the size of the stack.



//Solution 2

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/1.png-dlD8MieH
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/2.png-0HXeKTjn
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/3.png-A05Yf5ML
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/4.png-d4U3D-Uq
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/5.png-NVH7gYlt
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Queue%20using%20Stack/6.png-tvsCclo5



class StackQueue {
    constructor() {
        // Initialize your data structure here
        this.input = [];  // Stack to push elements
        this.output = []; // Stack to simulate FIFO order
    }

    // Push element x to the back of queue
    push(x) {
        this.input.push(x);
    }

    // Removes the element from in front of queue and returns that element
    pop() {
        // Shift input to output if output is empty
        if (this.output.length === 0) {
            while (this.input.length > 0) {
                this.output.push(this.input.pop());
            }
        }

        // If queue is still empty, return -1 (or throw an error if preferred)
        if (this.output.length === 0) {
            console.log("Queue is empty, cannot pop.");
            return -1;
        }

        return this.output.pop();
    }

    // Get the front element
    peek() {
        // Shift input to output if output is empty
        if (this.output.length === 0) {
            while (this.input.length > 0) {
                this.output.push(this.input.pop());
            }
        }

        // If queue is still empty, return -1 (or throw an error if preferred)
        if (this.output.length === 0) {
            console.log("Queue is empty, cannot peek.");
            return -1;
        }

        return this.output[this.output.length - 1];
    }

    // Returns true if the queue is empty, false otherwise
    isEmpty() {
        return this.input.length === 0 && this.output.length === 0;
    }
}

// Main function to test the StackQueue implementation
(function() {
    let q = new StackQueue();
    q.push(3);
    q.push(4);
    console.log("The element popped is", q.pop());
    q.push(5);
    console.log("The front of the queue is", q.peek());
    console.log("Is the queue empty?", q.isEmpty() ? "Yes" : "No");
    console.log("The element popped is", q.pop());
    console.log("The element popped is", q.pop());
    console.log("Is the queue empty?", q.isEmpty() ? "Yes" : "No");
})();



// Complexity Analysis
// Time Complexity: O(1) The average time complexity for each operation is O(1) because the push operation directly adds elements to the input stack, and the pop/top operations only transfer elements between stacks when the output stack is empty, which amortizes the cost over multiple operations.

// Space Complexity: O(2N) because, in the worst case, both the input and output stacks can each hold up to N elements, where N is the total number of elements in the queue. Therefore, the total space used is N + N = 2N.