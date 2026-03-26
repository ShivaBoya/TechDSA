// Sort a LL of 0's 1's and 2's
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the head of a singly linked list consisting of only 0, 1 or 2. Sort the given linked list and return the head of the modified list. Do it in-place by changing the links between the nodes without creating new nodes.


// Examples:
// Input: head -> 1 -> 0 -> 2 -> 0 -> 1

// Output: head -> 0 -> 0 -> 1 -> 1 -> 2

// Explanation: The values after sorting are [0, 0, 1, 1, 2].

// Input: head -> 1 -> 1 -> 1 -> 0

// Output: head -> 0 -> 1 -> 1 -> 1

// Explanation: The values after sorting are [0, 1, 1, 1].

// Input: head -> 2 -> 2 -> 1 -> 2

// Output:
// head -> 2 -> 2 -> 2 -> 1
// head -> 1 -> 2 -> 2 -> 2
// 1 -> 2 -> 2 -> 2
// head -> 2 -> 2 -> 2 -> 1

// Submit
// Constraints:
// 0 <= number of nodes in the Linked List <= 105
// 0 <= ListNode.val <= 2

// Similar Problems

// Hint 1
// Use three dummy pointers (zero_head, one_head, two_head) to track separate linked lists for 0s, 1s, and 2s.

// Hint 2
// Traverse the original list and distribute nodes into the corresponding lists. Merge the three lists by updating links: Connect the 0s list → 1s list → 2s list Ensure the tail of the last list points to NULL
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Sort%20a%20LL%20of%200's%201's%20and%202's/1.png-jhGQB_vX
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Sort%20a%20LL%20of%200's%201's%20and%202's/2.png-znKwIBYV
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Sort%20a%20LL%20of%200's%201's%20and%202's/3.png-UFopa5j5
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Sort%20a%20LL%20of%200's%201's%20and%202's/4.png-ry9uLfPz
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Sort%20a%20LL%20of%200's%201's%20and%202's/5.png-FPFTaCYb
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Sort%20a%20LL%20of%200's%201's%20and%202's/6.png-BfdMnJAm


// Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to sort the linked list
    sortList(head) {
        // Initialize counts
        let c0 = 0, c1 = 0, c2 = 0;
        let temp = head;

        /* Count the number of 0s, 
           1s, and 2s in the list */
        while (temp !== null) {
            if (temp.val === 0)
                c0++;
            else if (temp.val === 1)
                c1++;
            else if (temp.val === 2)
                c2++;
            temp = temp.next;
        }

        temp = head;

        /* Reassign values to 
           the nodes based on 
           the counts */
        while (temp !== null) {
            if (c0 > 0) {
                temp.val = 0;
                c0--;
            } else if (c1 > 0) {
                temp.val = 1;
                c1--;
            } else if (c2 > 0) {
                temp.val = 2;
                c2--;
            }
            temp = temp.next;
        }

        return head;
    }
}

// Function to print linked list
function printList(head) {
    while (head !== null) {
        process.stdout.write(head.val + " ");
        head = head.next;
    }
    console.log();
}

// Function to create new node
function newNode(data) {
    return new ListNode(data);
}

(function() {
    // Creating a linked list
    let head = newNode(1);
    head.next = newNode(2);
    head.next.next = newNode(0);
    head.next.next.next = newNode(1);
    head.next.next.next.next = newNode(2);
    head.next.next.next.next.next = newNode(0);
    head.next.next.next.next.next.next = newNode(1);

    // Print original list
    process.stdout.write("Original list: ");
    printList(head);

    // Sort the list
    let sol = new Solution();
    head = sol.sortList(head);

    // Print sorted list
    process.stdout.write("Sorted list: ");
    printList(head);
})();
