// Remove Nth node from the back of the LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the head of a singly linked list and an integer n. Remove the nth node from the back of the linked List and return the head of the modified list. The value of n will always be less than or equal to the number of nodes in the linked list.


// Examples:
// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, n = 2

// Output: head -> 1 -> 2 -> 3 -> 5

// Explanation: The 2nd node from the back was the node with value 4.

// Input: head -> 5 -> 4 -> 3 -> 2 -> 1, n = 5

// Output: head -> 4 -> 3 -> 2 -> 1

// Explanation: The 5th node from the back is the first node.

// Input: head -> 9 -> 8 -> 7, n = 1

// Output:
// head -> 8 -> 7
// head -> 9 -> 7
// head -> 9 -> 8
// head -> 9 -> 7 -> 8

// Submit
// Constraints:
// 1 <= number of nodes in the Linked List <= 105
// 0 <= ListNode.val <= 104
// 1 <= n <= number of nodes in the Linked List.

// Similar Problems

// Hint 1
// A brute-force approach involves: Finding the length of the linked list (O(n)). Removing the (length - n + 1)th node from the start (O(n)).

// Hint 2
// Use two pointers: fast and slow. Move fast n steps ahead. Move slow and fast together until fast reaches the end. slow will now be just before the node to remove. Adjust pointers to delete the nth node from the end.
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Remove%20Nth%20node%20from%20the%20back%20of%20the%20LL/1.png-HXj6tL6m

https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Remove%20Nth%20node%20from%20the%20back%20of%20the%20LL/2.png-KcBQFg8x
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Remove%20Nth%20node%20from%20the%20back%20of%20the%20LL/3.png-eTS6NT8o
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Remove%20Nth%20node%20from%20the%20back%20of%20the%20LL/4.png-hFjuGubZ

class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to remove the nth node from end
    removeNthFromEnd(head, n) {
        if (head === null) {
            return null;
        }
        let cnt = 0;
        let temp = head;

        // Count the number of nodes
        while (temp !== null) {
            cnt++;
            temp = temp.next;
        }

        /* If N equals 
        the total number of nodes
        delete the head */
        if (cnt === n) {
            return head.next;
        }

        /* Calculate the position 
        of the node to delete (res) */
        let res = cnt - n;
        temp = head;

        /* Traverse to the node 
        just before the one to delete */
        while (res > 1) {
            res--;
            temp = temp.next;
        }

        // Delete the Nth node from the end
        temp.next = temp.next.next;
        return head;
    }
}

// Function to print the linked list
function printLL(head) {
    let current = head;
    while (current !== null) {
        process.stdout.write(current.val + " ");
        current = current.next;
    }
    console.log();
}

const arr = [1, 2, 3, 4, 5];
const N = 3;
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);
head.next.next.next = new ListNode(arr[3]);
head.next.next.next.next = new ListNode(arr[4]);

// Solution instance
const solution = new Solution();
head = solution.removeNthFromEnd(head, N);
printLL(head);
