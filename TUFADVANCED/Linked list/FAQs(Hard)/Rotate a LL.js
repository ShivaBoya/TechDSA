// Rotate a LL
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the head of a singly linked list containing integers, shift the elements of the linked list to the right by k places and return the head of the modified list. Do not change the values of the nodes, only change the links between nodes.


// Examples:
// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, k = 2

// Output: head -> 4 -> 5 -> 1 -> 2 -> 3

// Explanation:

// List after 1 shift to right: head -> 5 -> 1 -> 2 -> 3 -> 4.

// List after 2 shift to right: head -> 4 -> 5 -> 1 -> 2 -> 3.

// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, k = 4

// Output: head -> 2 -> 3 -> 4 -> 5 -> 1

// Explanation:

// List after 1 shift to right: head -> 5 -> 1 -> 2 -> 3 -> 4.

// List after 2 shift to right: head -> 4 -> 5 -> 1 -> 2 -> 3.

// List after 3 shift to right: head -> 3 -> 4 -> 5 -> 1 -> 2.

// List after 4 shift to right: head -> 2 -> 3 -> 4 -> 5 -> 1.

// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, k = 7

// Output:
// Error
// head -> 5 -> 1 -> 2 -> 3 -> 4
// head -> 4 -> 5 -> 1 -> 2 -> 3
// head -> 3 -> 4 -> 5 -> 1 -> 2

// Submit
// Constraints:
// 0 <= number of nodes in the linked list <= 105
// -104 <= ListNode.val <= 104
// 0 <= k <= 5 * 105
// k may have values greater than number of nodes in the linked list.

// Similar Problems

// Hint 1
// A brute-force approach would: Perform k shifts one by one, moving the last node to the front (O(k * n) time). Use extra space (O(n)) by converting the list to an array, shifting elements, and reconstructing the list.

// Hint 2
// Find the Length of the List (O(n)) Determine n (number of nodes) to optimize shifts (k = k % n). Locate the New Tail (O(n)) The new tail is at (n - k)th node. The new head is at (n - k + 1)th node. Modify Links (O(1)) Set new_tail.next = NULL to break the list.


https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Rotate%20a%20LL/brute-TQwKLyNM


// Definition of Single Linked List
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to rotate the list by k steps
    rotateRight(head, k) {
        // Base case: if list is empty or has only one node
        if (!head || !head.next) 
            return head;

        // Perform rotation k times
        for (let i = 0; i < k; i++) {
            let temp = head;
            // Find the second last node
            while (temp.next.next) temp = temp.next;
            // Get the last node
            let end = temp.next;
            // Break the link between 
            // second last and last node
            temp.next = null;
            // Make the last node 
            // as new head
            end.next = head;
            head = end;
        }
        return head;
    }
}

// Utility function to insert node at end of list
function insertNode(head, val) {
    let newNode = new ListNode(val);
    if (!head) {
        return newNode;
    }
    let temp = head;
    while (temp.next) temp = temp.next;
    temp.next = newNode;
    return head;
}

// Utility function to print list
function printList(head) {
    while (head) {
        process.stdout.write(head.val.toString());
        if (head.next) process.stdout.write("->");
        head = head.next;
    }
    console.log();
}

let head = new ListNode(1);
// Inserting nodes
head = insertNode(head, 2);
head = insertNode(head, 3);
head = insertNode(head, 4);
head = insertNode(head, 5);

console.log("Original list: ");
printList(head);

let k = 2;
let solution = new Solution();
// Calling function for rotating right by k times
let newHead = solution.rotateRight(head, k);

console.log("After " + k + " iterations: ");
// List after rotating nodes
printList(newHead);
