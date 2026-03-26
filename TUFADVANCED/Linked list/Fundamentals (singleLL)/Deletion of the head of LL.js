// Deletion of the head of LL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list, delete the head of the linked list and return the head of the modified list.



// The head is the first node of the linked list.





// Please note that this section might seem a bit difficult without prior knowledge on what linkedlist is, we will soon try to add basics concepts for your ease! If you know the concepts already please go ahead to give a shot to the problem. Cheers!


// Examples:
// Input: head -> 1 -> 2 -> 3

// Output: head -> 2 -> 3

// Explanation: The first node was removed.

// Input: head -> 1

// Output: head

// Explanation: Note that the head of the linked list gets changed.

// Input: head -> 7 -> 8

// Output:
// head -> 7
// head -> 8
// 7 -> 8
// head -> 7 ->7 -> 8

// Submit
// Constraints:
// 1 <= number of nodes in the Linked List <= 1000
// 0 <= ListNode.val <= 100

// Similar Problems

// Hint 1
// Check if the list is empty (i.e., head is null or None). If true, return null or None, as there's no node to delete.

// Hint 2
// If the list contains at least one node, move the head pointer to the next node.
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20head%20of%20LL/1-1.drawio.png-LG1wKMIg
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20head%20of%20LL/1-2.drawio.png-c7nuywrX

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20head%20of%20LL/1-3.drawio.png-V17k13lf
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Deletion%20of%20the%20head%20of%20LL/1-4.drawio.png-p2dU9o9y

// Node structure
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to delete the head node of the linked list
    deleteHead(head) {
        // If list is empty, nothing to delete
        if (head === null) 
            return null;

        // Set temporary pointer
        let temp = head;

        // Update head to the next node 
        head = head.next;

        // Delete original head    
        temp = null;

        // Return new head          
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
    process.stdout.write("\n");
}

// Function to insert a new node at the beginning of the linked list
function insertAtHead(head, data) {
    let newNode = new ListNode(data);
    newNode.next = head;
    head = newNode;
    return head;
}

// Main function
function main() {
    // Create a linked list
    let head = null;
    head = insertAtHead(head, 3);
    head = insertAtHead(head, 2);
    head = insertAtHead(head, 1);

    process.stdout.write("Original list: ");
    printList(head);
    
    // Creating an instance of Solution Class
    let sol = new Solution();
    
    // Function call to delete the head node
    head = sol.deleteHead(head);

    process.stdout.write("List after deleting head: ");
    printList(head);
}

// Execute the main function
main();