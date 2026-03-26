// Delete the element with value X
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list and an integer X, delete the node with value X and return the head of the modified list.


// Examples:
// Input: head -> 3 -> 4 -> 5, X = 5

// Output: head -> 3 -> 4

// Explanation: The node with value 5 was removed.

// Input: head -> 3 -> 4 -> 5, X = 7

// Output: head -> 3 -> 4 -> 5

// Explanation: No nodes were removed.

// Input: head -> 3 -> 4 -> 5, X = 3

// Output:
// head -> 3 -> 4 -> 5 -> 3
// head -> 3 -> 5
// head -> 3 -> 4
// head -> 4 -> 5

// Submit
// Constraints:
// n == number of nodes in the Linked list
// 1 <= n <= 1000
// 0 <= ListNode.val <= 100
// 0 <= X <= 100
// Number of nodes with value X is either 0 or 1

// Similar Problems

// Hint 1
// If the list is empty (head is None), return None as there is no node to delete. If the value X is present in the head node, update the head pointer to head.next to remove the head node. Traverse the list starting from the head, keeping track of the previous node

// Hint 2
// Use a pointer to traverse the list starting from the head. Maintain a reference to the current node and the previous node during traversal.

// Definition of singly linked list
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20the%20element%20with%20value%20X/4-1.drawio.png-vngYbhO-
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20the%20element%20with%20value%20X/4-2.drawio.png-POIpiJMe
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20the%20element%20with%20value%20X/4-3.drawio%20(1).png-PbfiCo0Z

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20the%20element%20with%20value%20X/4-4.drawio.png-NE0stZgn


class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // To delete a node with a specific value in a linked list
    deleteNodeWithValueX(head, X) {
        // Check if list is empty
        if (head === null)
            return head;

        // If first node has target value, delete
        if (head.val === X) {
            head = head.next;
            return head;
        }

        let temp = head;
        let prev = null;

        /* Traverse the list to find 
        the node with the target value */
        while (temp !== null) {
            if (temp.val === X) {
                // Adjust the pointers
                prev.next = temp.next;
                return head;
            }
            prev = temp;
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
let arr = [0, 1, 2];
let X = 1;
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);

// Print the original list
console.log("Original List: ");
printLL(head);

// Create a Solution object
let sol = new Solution();
head = sol.deleteNodeWithValueX(head, X);

// Print the modified linked list
console.log("List after deleting the given value: ");
printLL(head);