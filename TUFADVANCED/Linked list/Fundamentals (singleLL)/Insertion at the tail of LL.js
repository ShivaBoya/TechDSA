// Insertion at the tail of LL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list and an integer X, insert a node with value X at the tail of the linked list and return the head of the modified list.



// The tail is the last node of the linked list.


// Examples:
// Input: head -> 1 -> 2 -> 3, X = 7

// Output: head -> 1 -> 2 -> 3 -> 7

// Explanation: 7 was added as the last node.

// Input: head, X = 0

// Output: head -> 0

// Explanation: 0 was added as the last/only node.

// Input: head -> 5 -> 6, X = 8

// Output:
// head -> 5 -> 8 -> 6
// head -> 8 -> 6 -> 5
// head -> 8 -> 5 -> 6
// head -> 5 -> 6 -> 8

// Submit
// Constraints:
// 0 <= number of nodes in the Linked List <= 1000
// 0 <= ListNode.val <= 100
// 0 <= X <= 100

// Similar Problems

// Hint 1
// Create a new node with value X and set its next pointer to None. If the list is empty (head is None), the new node becomes the head of the list. Otherwise, traverse the list to reach the current tail (node whose next pointer is None).

// Hint 2
// Use a pointer to traverse the list starting from the head. Stop when the pointer reaches the tail node (where next is None). Update the next pointer of the tail node to point to the new node
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20tail%20of%20LL/6-1.drawio.png-jkLXD2s5
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20tail%20of%20LL/6-2.drawio.png-3kveucDh
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20tail%20of%20LL/6-3.drawio%20(1).png-7slqqFgG
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20tail%20of%20LL/6-4.drawio.png-_1q3FmaE

// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Solution class
class Solution {
    // Function to insert a new node at the tail of the linked list
    insertAtTail(head, X) {
        if (head === null)
            return new ListNode(X);

        let temp = head;
        // Traversing until the last node
        while (temp.next !== null) {
            temp = temp.next;
        }

        let newNode = new ListNode(X);
        temp.next = newNode;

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
let arr = [10, 20, 30];
let val = 40;
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);

// Print the original list
console.log("Original List: ");
printLL(head);

// Create a Solution object
let sol = new Solution();
head = sol.insertAtTail(head, val);

// Print the modified linked list
console.log("List after inserting the given value at the tail:");
printLL(head);
