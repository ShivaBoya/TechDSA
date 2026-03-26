// Add two numbers in LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given two non-empty linked lists l1 and l2 which represent two non-negative integers.



// The digits are stored in reverse order with each node storing one digit.

// Add two numbers and return the sum as a linked list.



// The sum Linked List will be in reverse order as well.
// The Two given Linked Lists represent numbers without any leading zeros, except when the number is zero itself.

// Examples:
// Input: l1 = head -> 5 -> 4, l2 = head -> 4

// Output: head -> 9 -> 4

// Explanation: l1 = 45, l2 = 4.

// l1 + l2 = 45 + 4 = 49.

// Input: l1 = head -> 4 -> 5 -> 6, l2 = head -> 1 -> 2 -> 3

// Output: head -> 5 -> 7 -> 9

// Explanation: l1 = 654, l2 = 321.

// l1 + l2 = 654 + 321 = 975.

// Input: l1 = head -> 1, l2 = head -> 8 -> 7

// Output:
// head -> 7 -> 9
// head -> 9 -> 7
// head -> 1 -> 8 -> 7
// head -> 0 -> 8

// Submit
// Constraints:
// 1 <= Number of nodes in each Linked List <= 100
// 0 <= value of each node in both Linked List <= 9
// It is guaranteed that the list represents a number that does not have leading zeros.

// Similar Problems

// Hint 1
// Initialize variables carry = 0 for tracking carry-over from previous sum. dummy_head to store the result list. current pointer for traversal.

// Hint 2
// Compute sum = l1.val + l2.val + carry. Extract new_digit = sum % 10, and update carry = sum // 10. Create a new node with new_digit and attach it to the result list. Move l1 and l2 to their next nodes if they exist.






// Definition of Singly Linked List
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to add two numbers as linked list
    addTwoNumbers(l1, l2) {
        // Dummy node to act as the 
        // starting point of the result list
        let dummy = new ListNode();
        // Temp pointer to build 
        // the result list
        let temp = dummy;
        // Initialize carry
        let carry = 0;

        // Iterate while there are nodes in l1 or l2, 
        // or there's a carry to process
        while (l1 !== null || l2 !== null || carry !== 0) {
            let sum = 0;

            // Add the value from l1 
            // if available
            if (l1 !== null) {
                sum += l1.val;
                l1 = l1.next;
            }

            // Add the value from l2 
            // if available
            if (l2 !== null) {
                sum += l2.val;
                l2 = l2.next;
            }

            // Add the carry
            sum += carry;
            // Update the carry
            carry = Math.floor(sum / 10);

            // Create a new node with the digit value 
            // and attach it to the result list
            let node = new ListNode(sum % 10);
            temp.next = node;
            // Move to the 
            // next position in the result list
            temp = temp.next;
        }

        // Return the result list
        // skipping the dummy node
        return dummy.next;
    }
}

// Function to print the linked list
function printList(head) {
    let output = [];
    while (head !== null) {
        output.push(head.val);
        head = head.next;
    }
    console.log(output.join(" "));
}

// Manual creation of linked list
let l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
let l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

// Instance of solution class
let solution = new Solution();
let result = solution.addTwoNumbers(l1, l2);

// Print the result
printList(result);
