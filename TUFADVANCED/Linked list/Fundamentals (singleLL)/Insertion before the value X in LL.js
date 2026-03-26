// Insertion before the value X in LL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list and two integers X and val, insert a node with value val before the node with value X in the linked list and return the head of the modified list.


// Examples:
// Input: head -> 1 -> 2 -> 3, X = 2, val = 5

// Output: head -> 1 -> 5 -> 2 -> 3

// Explanation: The node with value 5 was added before the node with value 2

// Input: head -> 1 -> 2 -> 3, X = 7, val = 5

// Output: head -> 1 -> 2 -> 3

// Explanation: No node was added as X was not found in the list.

// Input: head -> 1, X = 1, val = 10

// Output:
// head -> 1 -> 10
// head -> 1 -> 1
// head -> 10 -> 1
// head -> 10

// Submit
// Constraints:
// n == number of nodes in the Linked List
// 1 <= n <= 1000
// 0 <= ListNode.val <= 100
// 0 <= X <= 100
// 0 <= val <= 100
// Number of nodes with value X is 0 or 1

// Similar Problems

// Hint 1
// Traverse the list from the head to locate the first node with value X.

// Hint 2
// If X is found at the head, the task becomes straightforward, create a new node and make it the new head. For all other positions, keep track of the node preceding X during traversal, as this is where the insertion will occur.
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-1.drawio.png-VbNf4r7a
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-3.drawio.png-a84tQo4v
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-3.drawio%20(1).png-9d7A-H7a
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-4.drawio.png-GUZ7DUNN
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-5.drawio.png-fVweAryx
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-6.drawio.png-HUgdUOS1
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20before%20the%20value%20X%20in%20LL/8-7.drawio.png-9m6DraJb



// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Solution class
class Solution {
    // Function to insert a new node before the given node
    insertBeforeX(head, X, val) {
        if (head === null) {
            return null;
        }

        /* Insert at the beginning if the
        value matches the head's data */
        if (head.val === X) {
            return new ListNode(val, head);
        }

        let temp = head;
        while (temp.next !== null) {
            /* Insert at the current position if the 
            next node has the desired value */
            if (temp.next.val === X) {
                let newNode = new ListNode(val, temp.next);
                temp.next = newNode;
                break;
            }
            temp = temp.next;
        }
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
let arr = [1, 2, 4, 5];
let X = 4, val = 3;
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);

// Print the original list
console.log("Original List: ");
printLL(head);

// Create a Solution object
let sol = new Solution();
head = sol.insertBeforeX(head, X, val);

// Print the modified linked list
console.log("List after inserting a new node before the given node: ");
printLL(head);