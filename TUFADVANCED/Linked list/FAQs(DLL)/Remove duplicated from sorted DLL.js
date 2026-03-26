// Remove duplicated from sorted DLL
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the head of a doubly linked list with its values sorted in non-decreasing order. Remove all duplicate occurrences of any value in the list so that only distinct values are present in the list.



// Return the head of the modified linked list.


// Examples:
// Input: head -> 1 <-> 1 <-> 3 <-> 3 <-> 4 <-> 5

// Output: head -> 1 <-> 3 <-> 4 <-> 5

// Explanation: head -> 1 <-> 1 <-> 3 <-> 3 <-> 4 <-> 5

// The underlined nodes were deleted to get the desired result.

// Input: head -> 1 <-> 1 <-> 1 <-> 1 <-> 1 <-> 2

// Output: head -> 1 <-> 2

// Explanation: head -> 1 <-> 1 <-> 1 <-> 1 <-> 1 <-> 2

// The underlined nodes were deleted to get the desired result.

// Input: head -> 1 <-> 2 <-> 3

// Output:
// head -> 1 -> 2 -> 3
// head -> 1 <-> 1 <-> 2 <-> 3
// head -> 1 <-> 2 <-> 3
// head -> 3 <-> 2 <-> 1

// Submit
// Constraints:
// 1 <= number of nodes in the linked list <= 105
// -104 <= ListNode.val <= 104
// Values of nodes are sorted in non-decreasing order.

// Similar Problems

// Hint 1
// A brute-force approach would involve: Using a HashMap (O(n) space) to track occurrences. Reconstructing the DLL without duplicates.

// Hint 2
// Since the list is already sorted, duplicates will always be adjacent. Traverse the list (O(n)), removing all occurrences of duplicate values in one pass. Use a dummy node (O(1) space) to handle head modifications cleanly.
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Remove%20duplicated%20from%20sorted%20DLL/1.png-I-tVsLFR
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Remove%20duplicated%20from%20sorted%20DLL/2.png-d60lzb_C
https://static.takeuforward.org/premium/Linked-List/FAQS%20DLL/Remove%20duplicated%20from%20sorted%20DLL/3.png-iUobHzty



// Definition of doubly linked list
class ListNode {
    constructor(val = 0, next = null, prev = null) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class Solution {
    // To remove duplicates from a sorted doubly linked list
    removeDuplicates(head) {
        let temp = head;
        
        // Traverse the list
        while (temp !== null && temp.next !== null) {
            let nextNode = temp.next;
            
            // Remove all duplicate nodes
            while (nextNode !== null && nextNode.val === temp.val) {
                // Store the duplicate node
                let duplicate = nextNode;
                // Move to the next node
                nextNode = nextNode.next;
                // Delete the duplicate node
                duplicate = null;
            }
            
            /* Link the current node 
               to the next non-duplicate node */
            temp.next = nextNode;
            /* Update previous pointer 
               of next non-duplicate node */
            if (nextNode !== null) {
                nextNode.prev = temp;
            }
            
            // Move to the next node
            temp = temp.next;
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
    // Creating a sorted doubly linked list:
    let head = newNode(1);
    head.next = newNode(2);
    head.next.prev = head;
    head.next.next = newNode(2);
    head.next.next.prev = head.next;
    head.next.next.next = newNode(3);
    head.next.next.next.prev = head.next.next;
    head.next.next.next.next = newNode(4);
    head.next.next.next.next.prev = head.next.next.next;
    head.next.next.next.next.next = newNode(4);
    head.next.next.next.next.next.prev = head.next.next.next.next;
    head.next.next.next.next.next.next = newNode(5);
    head.next.next.next.next.next.next.prev = head.next.next.next.next.next;

    // Print original list
    process.stdout.write("Original list: ");
    printList(head);

    // Remove duplicates
    let sol = new Solution();
    head = sol.removeDuplicates(head);

    // Print modified list
    process.stdout.write("Modified list: ");
    printList(head);
})();
