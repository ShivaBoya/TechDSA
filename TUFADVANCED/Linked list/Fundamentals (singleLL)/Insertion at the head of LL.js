// Insertion at the head of LL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list and an integer X, insert a node with value X at the head of the linked list and return the head of the modified list.



// The head is the first node of the linked list.


// Examples:
// Input: head -> 1 -> 2 -> 3, X = 7

// Output: head -> 7 -> 1 -> 2 -> 3

// Explanation: 7 was added as the 1st node.

// Input: head, X = 7

// Output: head -> 7

// Explanation: 7 was added as the 1st node.

// Input: head -> 1 -> 3, X = 4

// Output:
// head -> 1 -> 3 -> 4
// head -> 4 -> 1 -> 3
// head -> 1
// head -> 4 -> 3 -> 1

// Submit
// Constraints:
// 0 <= number of nodes in the Linked List <= 1000
// 0 <= ListNode.val <= 100
// 0 <= X <= 100

// Similar Problems

// Hint 1
// Create a new node with value X. Set the next pointer of the new node to the current head.

// Hint 2
// Update the head pointer to point to the new node, making it the first node of the list.
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20head%20of%20LL/5-1.drawio.png-3UjL-hhT
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20head%20of%20LL/5-2.drawio.png-Q7r8eEuM
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20head%20of%20LL/5-3.drawio.png-7MZ7RNn8
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20head%20of%20LL/5-4.drawio.png-oxZ7XfOo

// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Solution class
class Solution {
    // Function to insert at head
    insertAtHead(head, X) {
        // Creating a new node
        let newnode = new ListNode(X);
        
        /* Making next of newly created node to 
        point to the head of the LinkedList */
        newnode.next = head;
        
        // Making newly created node as head
        head = newnode;
        
        // Return the head of modified list
        return head;
    }
}

// Helper Function to print the linked list
function printLL(head) {
    let current = head;
    while (current !== null) {
        process.stdout.write(current.val + " ");
        current = current.next;
    }
    console.log();
}

// Main function
let arr = [20, 30, 40];
let X= 10;
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);

// Print the original list
console.log("Original List: ");
printLL(head);

// Create a Solution object
let sol = new Solution();
head = sol.insertAtHead(head, X);

// Print the modified linked list
console.log("List after inserting the given value at head: ");
printLL(head);