// Implement Min Stack
// 100
// Hard
// Companies
// Hint
// IFQ
// Design a stack that supports the following operations in constant time: push, pop, top, and retrieving the minimum element.



// Implement the MinStack class:



// MinStack(): Initializes the stack object.

// void push(int val): Pushes the element val onto the stack.

// void pop(): removes the element on the top of the stack.

// int top(): gets the top element of the stack.

// int getMin(): retrieves the minimum element in the stack.


// Examples:
// Input:

// ["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"]

// [ [], [-2], [0], [-3], [ ], [ ], [ ], [ ] ]



// Output:

// [null, null, null, null, -3, null, 0, -2]



// Explanation:

// MinStack minStack = new MinStack();

// minStack.push(-2);

// minStack.push(0);

// minStack.push(-3);

// minStack.getMin(); // returns -3

// minStack.pop();

// minStack.top();  // returns 0

// minStack.getMin(); // returns -2

// Input:

// ["MinStack", "push", "push", "getMin", "push", "pop", "getMin", "top"]

// [ [ ], [5], [1], [ ], [3], [ ], [ ], [ ] ]



// Output:

// [null, null, null, 1, null, null, 1, 1]



// Explanation:

// MinStack minStack = new MinStack();

// minStack.push(5);

// minStack.push(1);

// minStack.getMin(); // returns 1

// minStack.push(3);

// minStack.pop();

// minStack.getMin(); // returns 1

// minStack.top();  // returns 1

// Input:

// ["MinStack", "push", "push", "push", "top", "getMin", "pop", "getMin"]

// [[], [10], [15], [5], [], [], [], []]

// Output:
// [null, null, null, null, 5, 5, null, 10]
// [null, null, null, null, 5, 5, null, 5]
// [null, null, null, null, 15, 10, null, 5]
// [null, null, null, null, 15, 5, null, 5]

// Submit
// Constraints:
// -105 <= val <=105
// Methods pop, top and getMin operations will always be called on non-empty stacks.
// At most 5*104 calls will be made to push, pop, top, and getMin.

// Similar Problems

// Hint 1
// A brute-force approach would store elements in a normal stack and find the minimum by scanning all elements on each getMin() call, resulting in O(n) worst-case time complexity.

// Hint 2
// Use a primary stack (stack) to store elements. Use a secondary stack (min_stack) to track the minimum value at each push. When pushing a new element, compare it with the current minimum. Push the smaller value onto min_stack. When popping, remove from both stacks.





//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/1.png-wRGjKHf1
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/2.png-rxlIVCRj
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/3.png-FbdS1Tyj
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/4.png-LFLjZ9Po
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/5.png-pFon4nYc
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/6.png-nqm12MDT
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/7.png-5_fcVrbU
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/8.png-QMY6PE4k
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/9.png-4kMaifSA

// Class to implement Minimum Stack
class MinStack {
    // Initialize a stack
    constructor() {
        this.st = [];
    }

    // Method to push a value in stack
    push(value) {
        // If stack is empty
        if (this.st.length === 0) {
            // Push current value as minimum
            this.st.push([value, value]);
            return;
        }

        // Update the current minimum
        const mini = Math.min(this.getMin(), value);

        // Add the pair to the stack
        this.st.push([value, mini]);
    }

    // Method to pop a value from stack
    pop() {
        // Using in-built pop method
        this.st.pop();
    }

    // Method to get the top of stack
    top() {
        // Return the top value
        return this.st[this.st.length - 1][0];
    }

    // Method to get the minimum in stack
    getMin() {
        // Return the minimum
        return this.st[this.st.length - 1][1];
    }
}

// Main function to demonstrate the MinStack functionality
const s = new MinStack();

// Function calls
s.push(-2);
s.push(0);
s.push(-3);
console.log(s.getMin() + " ");
s.pop();
console.log(s.top() + " ");
s.pop();
console.log(s.getMin());

// Complexity Analysis:
// Time Complexity: O(1) All the operations take constant time.

// Space Complexity: O(2*N) (where N is the total number of calls made for push operation)
// All the numbers are stored in pairs leading to a stack space of O(2*N).




///Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/1.png-arleTtG2
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/2.png-IqoCjuKb
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/3.png-Lv54vMfM
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/4.png-T-bJ6o_J
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/5.png-43FV3fg-
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/6.png-E8OOjSXy
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/7.png-Kn4SsjWa
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/8.png--VylZTJv
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Implement%20Min%20Stack/9.png-u7OF2c1k




class MinStack {
    constructor() {
        // Initialize a stack
        this.st = [];
        // To store the minimum value
        this.mini = null;
    }

    // Method to push a value in stack
    push(value) {
        // If stack is empty
        if (this.st.length === 0) {
            // Update the minimum value
            this.mini = value;

            // Push current value as minimum
            this.st.push(value);
            return;
        }

        // If the value is greater than the minimum
        if (value > this.mini) {
            this.st.push(value);
        } else {
            // Add the modified value to stack
            this.st.push(2 * value - this.mini);
            // Update the minimum
            this.mini = value;
        }
    }

    // Method to pop a value from stack
    pop() {
        // Base case
        if (this.st.length === 0) return;

        // Get the top
        let x = this.st.pop();

        // If the modified value was added to stack
        if (x < this.mini) {
            // Update the minimum
            this.mini = 2 * this.mini - x;
        }
    }

    // Method to get the top of stack
    top() {
        // Base case
        if (this.st.length === 0) return -1;

        // Get the top
        let x = this.st[this.st.length - 1];

        // Return top if minimum is less than the top
        if (this.mini < x) return x;

        // Otherwise return mini
        return this.mini;
    }

    // Method to get the minimum in stack
    getMin() {
        // Return the minimum
        return this.mini;
    }
}

// Example usage
let s = new MinStack();

// Function calls
s.push(-2);
s.push(0);
s.push(-3);
console.log(s.getMin(), " ");
s.pop();
console.log(s.top(), " ");
s.pop();
console.log(s.getMin());




// Complexity Analysis:
// Time Complexity: O(1) All the operations take constant time.

// Space Complexity: O(N) (where N is the total number of calls made for push operation)
// As only one value per element is stored in the stack.