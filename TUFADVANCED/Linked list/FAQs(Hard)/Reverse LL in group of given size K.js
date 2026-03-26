// Reverse LL in group of given size K
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the head of a singly linked list containing integers, reverse the nodes of the list in groups of k and return the head of the modified list. If the number of nodes is not a multiple of k, then the remaining nodes at the end should be kept as is and not reversed.



// Do not change the values of the nodes, only change the links between nodes.


// Examples:
// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, k = 2

// Output: head -> 2 -> 1 -> 4 -> 3 -> 5

// Explanation: The groups 1 -> 2 and 3 -> 4 were reversed as 2 -> 1 and 4 -> 3.

// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, k = 3

// Output: head -> 3 -> 2 -> 1 -> 4 -> 5

// Explanation: The groups 1 -> 2 -> 3 were reversed as 3 -> 2 -> 1.

// Note that 4 -> 5 was not reversed.

// Input: head -> 6 -> 1 -> 2 -> 3 -> 4 -> 7, k = 4

// Output:
// head -> 3 -> 2 -> 1 -> 6 -> 7 -> 4
// head -> 4 -> 7 -> 3 -> 2 -> 1 -> 6
// head -> 3 -> 2 -> 1 -> 6 -> 4 -> 7
// head -> 7 -> 4 -> 6 -> 1 -> 2 -> 3

// Submit
// Constraints:
// 1 <= k <= number of nodes in the linked list <= 105
// -104 <= ListNode.val <= 104

// Hint 1
// A brute-force approach would involve: Extracting all nodes into an array (O(n) space). Reversing every k-sized subarray. Rebuilding the list (O(n) time).

// Hint 2
// Traverse the list to find k-sized groups. Reverse each k-group iteratively. Maintain pointers to link reversed groups correctly. If a remaining group has fewer than k nodes, keep it as is.



https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Reverse%20LL%20in%20group%20of%20given%20size%20K/1.png-dnQrF2Xx
https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Reverse%20LL%20in%20group%20of%20given%20size%20K/2.png-KhK82Y_C
https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Reverse%20LL%20in%20group%20of%20given%20size%20K/3.png-9SST4c70
https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Reverse%20LL%20in%20group%20of%20given%20size%20K/4.png--BYprqgi

// Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to reverse a linked list 
    // using the 3-pointer approach
    reverseLinkedList(head) {
        /* Initialize 'temp' at 
         * head of linked list */
        let temp = head;
        
        /* Initialize pointer 'prev' 
         * to NULL, representing 
         * the previous node */
        let prev = null;
        
        // Continue till 'temp' 
        // reaches the end (NULL)
        while (temp !== null) {
            /* Store the next node in 'front' 
             * to preserve the reference */
            let front = temp.next;
            
            /* Reverse the direction of the 
             * current node's 'next' pointer 
             * to point to 'prev' */
            temp.next = prev;
            
            /* Move 'prev' to the current 
             * node for the next iteration */
            prev = temp;
            
            /* Move 'temp' to the 'front' node 
             * advancing the traversal */
            temp = front;
        }
        
        // Return the new head 
        // of the reversed linked list
        return prev;
    }

    // Function to get the Kth node from a 
    // given position in the linked list
    getKthNode(temp, k) {
        // Decrement K 
        // as we already start 
        // from the 1st node
        k -= 1;

        // Decrement K until it reaches the desired position
        while (temp !== null && k > 0) {
            // Decrement k as temp progresses
            k--;
            
            // Move to the next node
            temp = temp.next;
        }
        
        // Return the Kth node
        return temp;
    }

    // Function to reverse nodes in groups of K
    reverseKGroup(head, k) {
        /* Initialize a temporary 
         * node to traverse the list */
        let temp = head;

        /* Initialize a pointer to track 
         * the last node of the previous group */
        let prevLast = null;
        
        // Traverse through the linked list
        while (temp !== null) {
            // Get the Kth node of the current group
            let kThNode = this.getKthNode(temp, k);

            /* If the Kth node is NULL 
             * (not a complete group) */
            if (kThNode === null) {
                /* If there was a previous group, 
                 * link the last node to the current node */
                if (prevLast !== null) {
                    prevLast.next = temp;
                }
                
                // Exit the loop
                break;
            }
            
            /* Store the next node 
             * after the Kth node */
            let nextNode = kThNode.next;

            /* Disconnect the Kth node 
             * to prepare for reversal */
            kThNode.next = null;

            // Reverse the nodes from temp to the Kth node
            this.reverseLinkedList(temp);
            
            /* Adjust the head if the reversal 
             * starts from the head */
            if (temp === head) {
                head = kThNode;
            } else {
                /* Link the last node of the previous 
                 * group to the reversed group */
                prevLast.next = kThNode;
            }

            /* Update the pointer to the 
             * last node of the previous group */
            prevLast = temp;

            // Move to the next group
            temp = nextNode;
        }
        
        // Return the head of the modified linked list
        return head;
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

// Create a linked list with values 5, 4, 3, 7, 9 and 2
let head = new ListNode(5);
head.next = new ListNode(4);
head.next.next = new ListNode(3);
head.next.next.next = new ListNode(7);
head.next.next.next.next = new ListNode(9);
head.next.next.next.next.next = new ListNode(2);

// Print the original linked list
process.stdout.write("Original Linked List: ");
printLinkedList(head);

// Reverse the linked list in groups of K
const solution = new Solution();
head = solution.reverseKGroup(head, 4);

// Print the reversed linked list
process.stdout.write("Reversed Linked List: ");
printLinkedList(head);
