// Reverse a LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the head of a singly linked list. Reverse the given linked list and return the head of the modified list.


// Examples:
// Input: head -> 1 -> 2 -> 3 -> 4 -> 5

// Output: head -> 5 -> 4 -> 3 -> 2 -> 1

// Explanation: All the links are reversed and the head now points to the last node of the original list.

// Input: head -> 6 -> 8

// Output: head -> 8 -> 6

// Explanation: All the links are reversed and the head now points to the last node of the original list.

// This can be seen like: 6 <- 8 <- head.

// Input: head -> 1

// Output:
// head -> 0 -> 1
// head -> 1 -> 0
// head -> 1
// 1

// Submit
// Constraints:
// 0 <= number of nodes in the Linked List <= 105
// 0 <= ListNode.val <= 104

// Hint 1
// A brute-force approach would involve: Storing nodes in an array. Reconstructing the linked list from the array in reverse order. Drawback: Uses O(n) extra space, violating the in-place constraint.

// Hint 2
// Use three pointers: prev, current, and next: Initialize prev = NULL, current = head. Iterate through the list, reversing links (current.next = prev). Move prev and current forward. When current becomes NULL, prev points to the new head.

https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Reverse%20a%20LL/1.png--1rXzvDa
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Reverse%20a%20LL/2.png-hQAWmW9o
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Reverse%20a%20LL/3.png-d_pKrNYk
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Reverse%20a%20LL/4.png-gJy_OT1W

https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Reverse%20a%20LL/5.png-xlb2mJH8

// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    /*Function to reverse a linked list
    Using the 3-pointer approach*/
    reverseList(head) {
        /*Initialize 'temp' at
        head of linked list*/
        let temp = head;
        
        /*Initialize pointer 'prev' to NULL,
        representing the previous node*/
        let prev = null;
        
        /*Traverse the list, continue till
        'temp' reaches the end (NULL)*/
        while (temp !== null) {
            /* Store the next node in
            'front' to preserve the reference*/
            let front = temp.next;
            
            /*Reverse the direction of the
            current node's 'next' pointer
            to point to 'prev'*/
            temp.next = prev;
            
            /*Move 'prev' to the current
            node for the next iteration*/
            prev = temp;
            
            /*Move 'temp' to the 'front' node
            advancing the traversal*/
            temp = front;
        }
        
        /*Return the new head of
        the reversed linked list*/
        return prev;
    }
}

// Function to print the linked list
function printLinkedList(head) {
    let temp = head;
    while (temp !== null) {
        process.stdout.write(temp.val + " ");
        temp = temp.next;
    }
    console.log();
}

// Create a linked list with
// Values 1, 3, 2, and 4
let head = new ListNode(1);
head.next = new ListNode(3);
head.next.next = new ListNode(2);
head.next.next.next = new ListNode(4);

// Print the original linked list
console.log("Original Linked List: ");
printLinkedList(head);

// Solution instance
const solution = new Solution();
// Reverse the linked list
head = solution.reverseList(head);

// Print the reversed linked list
console.log("Reversed Linked List: ");
printLinkedList(head);
