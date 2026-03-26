// Deletion of the tail of LL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list, delete the tail of the linked list and return the head of the modified list.



// The tail is the last node of the linked list.


// Examples:
// Input: head -> 1 -> 2 -> 3

// Output: head -> 1 -> 2

// Explanation: The last node was removed.

// Input: head -> 1

// Output: head

// Explanation: Note that the value of head is null here.

// Input: head -> 7 -> 8

// Output:
// 7 -> 8
// head -> 8
// head -> 7
// head -> 7 -> 8

// Submit
// Constraints:
// 1 <= number of nodes in the Linked List <= 1000
// 0 <= ListNode.val <= 100

// Similar Problems

// Hint 1
// If the list is empty (head == None), return None. If there is only one node (head.next == None), removing the tail leaves an empty list, so return None.

// Hint 2
// Traverse to the last node (tail), which is the node where next == None. Update the second last node’s next = None to remove the tail. Return the updated head of the list.


https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20tail%20of%20LL/2-1.drawio.png-OamqupyB

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20tail%20of%20LL/2-2.drawio.png-GFiz4vT1
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20tail%20of%20LL/2-3.drawio.png-VmNChTDd
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20tail%20of%20LL/2-4.drawio.png-ZQcNfEfK
// Node structure
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to delete the tail node of linked list 
    deleteTail(head) {
        
        // If the list is empty or has only one node
        if (head === null || head.next === null)
            return null; // Return null
        
        // Temporary pointer
        let temp = head;
        
        /*Traverse to the second last
        node in the list*/
        while (temp.next.next !== null) {
            temp = temp.next;
        }
        
        // Delete the last node
        temp.next = null;
        
        // Return head of modified list
        return head;
    }
}

// Function to print the linked list
function printList(head) {
    let current = head;
    while (current !== null) {
        process.stdout.write(current.val + " ");
        current = current.next;
    }
    console.log();
}

// Function to insert a new node at the beginning of the linked list
function insertAtHead(head, data) {
    let newNode = new ListNode(data);
    newNode.next = head;
    return newNode;
}

// Main function
let head = null;
head = insertAtHead(head, 3);
head = insertAtHead(head, 2);
head = insertAtHead(head, 1);

console.log("Original list: ");
printList(head);

// Creating an instance of Solution class
let sol = new Solution();

// Function call to delete the tail node
head = sol.deleteTail(head);

console.log("List after deleting tail: ");
printList(head);