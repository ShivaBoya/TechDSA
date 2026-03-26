// Delete all occurrences of a key in DLL
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the head of a doubly linked list and an integer target. Delete all nodes in the linked list with the value target and return the head of the modified linked list.


// Examples:
// Input: head -> 1 <-> 2 <-> 3 <-> 1 <-> 4, target = 1

// Output: head -> 2 <-> 3 <-> 4

// Explanation: All nodes with the value 1 were removed.

// Input: head -> 2 <-> 3 <-> -1 <-> 4 <-> 2, target = 2

// Output: head -> 3 <-> -1 <-> 4

// Explanation: All nodes with the value 2 were removed.

// Note that the value of head is changed.

// Input: head -> 7 <-> 7 <-> 7 <-> 7, target = 7

// Output:
// head -> 7 <-> 7 <-> 7
// head <-> 7
// head -> 7
// head

// Submit
// Constraints:
// 0 <= number of nodes in the linked list <= 105
// -104 <= ListNode.val <= 104
// -104 <= target <= 104

// Similar Problems

// Hint 1
// A brute-force approach would involve: Creating a new list while copying only non-target nodes. Reconstructing the DLL (O(n) space).

// Hint 2
// Traverse the list (O(n)), deleting nodes in-place. Handle three cases efficiently: Head node contains target → Update head. Middle nodes contain target → Update prev.next and next.prev. Tail node contains target → Update prev.next = NULL.
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Delete%20all%20occurrences%20of%20a%20key%20in%20DLL/1.png-ru8o0B3W
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Delete%20all%20occurrences%20of%20a%20key%20in%20DLL/2.png--H58D5qd
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Delete%20all%20occurrences%20of%20a%20key%20in%20DLL/3.png-KQ_BHxlf
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Delete%20all%20occurrences%20of%20a%20key%20in%20DLL/4.png-WR6JVG_y

// Definition of doubly linked list
class ListNode {
    constructor(val = 0, next = null, prev = null) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class Solution {
    // Function to delete all occurrences of a target value
    deleteAllOccurrences(head, target) {
        let temp = head;

        while (temp !== null) {
            if (temp.val === target) {
                // Update head if needed
                if (temp === head) {
                    head = temp.next;
                }

                let nextNode = temp.next;
                let prevNode = temp.prev;

                // Update previous node's next
                if (nextNode !== null) {
                    nextNode.prev = prevNode;
                }

                // Update next node's previous
                if (prevNode !== null) {
                    prevNode.next = nextNode;
                }

                // Move to the next node
                temp = nextNode;
            } else {
                temp = temp.next;
            }
        }

        return head;
    }
}

// Function to print doubly linked list
function printList(head) {
    let temp = head;
    while (temp !== null) {
        process.stdout.write(temp.val + " ");
        temp = temp.next;
    }
    console.log();
}

// Helper function to create a new node
function newNode(data) {
    return new ListNode(data);
}

(function() {
    // Creating doubly linked list
    let head = newNode(1);
    head.next = newNode(2);
    head.next.prev = head;
    head.next.next = newNode(3);
    head.next.next.prev = head.next;
    head.next.next.next = newNode(2);
    head.next.next.next.prev = head.next.next;
    head.next.next.next.next = newNode(4);
    head.next.next.next.next.prev = head.next.next.next;
    head.next.next.next.next.next = newNode(2);
    head.next.next.next.next.next.prev = head.next.next.next.next;
    head.next.next.next.next.next.next = newNode(5);
    head.next.next.next.next.next.next.prev = head.next.next.next.next.next;

    // Print original list
    process.stdout.write("Original list: ");
    printList(head);

    // Delete all occurrences of 2
    let sol = new Solution();
    head = sol.deleteAllOccurrences(head, 2);

    // Print modified list
    process.stdout.write("Modified list: ");
    printList(head);
})();
