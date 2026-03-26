// Implement Stack using Arrays
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement a Last-In-First-Out (LIFO) stack using an array. The implemented stack should support the following operations: push, pop, peek, and isEmpty.



// Implement the ArrayStack class:



// void push(int x): Pushes element x onto the stack.

// int pop(): Removes and returns the top element of the stack.

// int top(): Returns the top element of the stack without removing it.

// boolean isEmpty(): Returns true if the stack is empty, false otherwise.







// Please note that this section might seem a bit difficult without prior knowledge on what stacks is, we will soon try to add basics concepts for your ease! If you know the concepts already please go ahead to give a shot to the problem. Cheers!


// Examples:
// Input: ["ArrayStack", "push", "push", "top", "pop", "isEmpty"]

// [[], [5], [10], [], [], []]

// Output: [null, null, null, 10, 10, false]

// Explanation:

// ArrayStack stack = new ArrayStack();

// stack.push(5);

// stack.push(10);

// stack.top(); // returns 10

// stack.pop(); // returns 10

// stack.isEmpty(); // returns false

// Input: ["ArrayStack","isEmpty", "push", "pop", "isEmpty"]

// [[], [], [1], [], []]

// Output: [null, true, null, 1, true]

// Explanation: 

// ArrayStack stack = new ArrayStack();

// stack.push(1);

// stack.pop(); // returns 1

// stack.isEmpty(); // returns true

// Input: ["ArrayStack", "isEmpty"]

// [[], []]

// Output:
// [null, true]
// [null, false]
// [false, false]
// [true, true]

// Submit
// Constraints:
// 1 <= numbers of calls made <= 100
// 1 <= x <= 100

// Similar Problems

// Hint 1
// Calling pop() or top() on an empty stack should raise an appropriate exception.

// Hint 2
// Ensure isEmpty() accurately reflects whether the stack has elements.


https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/1.png-SWzXCwAr
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/2.png-5_8J9tL5
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/3.png-n2kFME-u
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/4.png-XLTJAMno
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/5.png-qs55l6zH
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/6.png-lySd_POx
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/7.png-Qoq0sAWh
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Stacks/Implement%20Stack%20using%20Arrays/8.png-pC47PV7-






class ArrayStack {
    // Constructor
    constructor(size = 1000) {
        // Array to hold elements
        this.stackArray = new Array(size);
        // Maximum capacity
        this.capacity = size;
        // Index of top element
        this.topIndex = -1; // Initialize stack as empty
    }

    // Pushes element x 
    push(x) {
        if (this.topIndex >= this.capacity - 1) {
            console.log("Stack overflow");
            return;
        }
        this.stackArray[++this.topIndex] = x;
    }

    // Removes and returns top element
    pop() {
        if (this.isEmpty()) {
            console.log("Stack is empty");
            // Return invalid value
            return -1;
        }
        return this.stackArray[this.topIndex--];
    }

    // Returns top element
    top() {
        if (this.isEmpty()) {
            console.log("Stack is empty");
            return -1;
        }
        return this.stackArray[this.topIndex];
    }

    /* Returns true if the 
       stack is empty, false otherwise */
    isEmpty() {
        return this.topIndex === -1;
    }
}

// Main function
const stack = new ArrayStack();
const commands = ["ArrayStack", "push", "push", "top", "pop", "isEmpty"];
const inputs = [[], [5], [10], [], [], []];

for (let i = 0; i < commands.length; ++i) {
    switch (commands[i]) {
        case "push":
            stack.push(inputs[i][0]);
            console.log("null");
            break;
        case "pop":
            console.log(stack.pop());
            break;
        case "top":
            console.log(stack.top());
            break;
        case "isEmpty":
            console.log(stack.isEmpty() ? "true" : "false");
            break;
        case "ArrayStack":
            console.log("null");
            break;
    }
}




// Complexity Analysis
// Time Complexity: O(1) because the individual stack operations take O(1).

// Space Complexity: O(N) for using a stack which is equivalent to the size of the array.